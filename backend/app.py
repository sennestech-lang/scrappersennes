import time
import random
import logging
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import Flask, request, jsonify
from flask_cors import CORS
from playwright.sync_api import sync_playwright

# Configuração de Logs
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

app = Flask(__name__)
CORS(app)  # Permite que o Frontend (Porta 5173) fale com este Backend (Porta 5000)

# --- UTILITÁRIOS ---
def random_sleep(min_s=1, max_s=3):
    time.sleep(random.uniform(min_s, max_s))

def get_browser_context(p):
    """Cria um navegador Chromium furtivo"""
    browser = p.chromium.launch(headless=True) # Mude para False para ver o robô trabalhando
    context = browser.new_context(
        user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36",
        viewport={'width': 1280, 'height': 720},
        locale='pt-BR'
    )
    return browser, context

# --- ROTAS DA API ---

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "online", "version": "SennesScrapper Enterprise v4.0"}), 200

@app.route('/api/scrape', methods=['POST'])
def scrape_companies():
    """
    Scraper de Empresas via Google Maps
    """
    data = request.json
    keywords = data.get('keywords', '')
    location = data.get('location', 'Brasil')
    limit = int(data.get('limit', 50))
    
    search_term = f"{keywords} em {location}"
    logging.info(f"Iniciando busca de empresas: {search_term} (Limit: {limit})")
    
    leads = []

    with sync_playwright() as p:
        browser, context = get_browser_context(p)
        page = context.new_page()
        
        try:
            # Acessa Google Maps
            page.goto("https://www.google.com/maps", timeout=60000)
            page.wait_for_selector("input#searchboxinput")
            
            # Busca
            page.fill("input#searchboxinput", search_term)
            page.keyboard.press("Enter")
            page.wait_for_selector('div[role="feed"]', timeout=15000)
            
            # Scroll Infinito para carregar resultados
            feed = page.locator('div[role="feed"]')
            prev_count = 0
            
            while len(leads) < limit:
                # Scroll
                feed.focus()
                page.keyboard.press("End")
                random_sleep(1, 2)
                
                # Coleta Elementos
                cards = page.locator('div[role="article"]').all()
                current_count = len(cards)
                
                if current_count == prev_count:
                    # Tenta mais uma vez, se não mudar, acabou
                    random_sleep(2, 4)
                    if len(page.locator('div[role="article"]').all()) == prev_count:
                        break
                prev_count = current_count

                # Extração (Processa apenas os novos para ganhar tempo)
                # Nota: Em produção real, ideal é coletar URLs e visitar uma por uma para dados completos
                # Aqui faremos uma extração rápida da lista
                
                # Vamos extrair o texto visível dos cards carregados
                # O Playwright pode perder referência se o DOM mudar, então pegamos o texto bruto
                pass 
            
            # Extração Detalhada (Iterando sobre os cards carregados)
            cards = page.locator('div[role="article"]').all()
            logging.info(f"Cards encontrados: {len(cards)}")

            for i, card in enumerate(cards[:limit]):
                try:
                    text = card.inner_text()
                    lines = text.split('\n')
                    
                    # Heurística simples para extrair dados do texto do card
                    company_name = lines[0] if len(lines) > 0 else "Desconhecido"
                    
                    # Tenta achar telefone (padrão brasileiro)
                    phone = ""
                    for line in lines:
                        if "(" in line and ")" in line and "-" in line:
                            phone = line
                            break
                    
                    # Tenta achar rating
                    rating = 0.0
                    try:
                        rating_str = card.locator('.fontDisplayPixel').first.inner_text() if card.locator('.fontDisplayPixel').count() > 0 else "0"
                        rating = float(rating_str.replace(',','.'))
                    except:
                        pass

                    leads.append({
                        "id": str(i),
                        "companyName": company_name,
                        "fantasyName": company_name,
                        "cnpj": "Consulte Receita", # Maps não dá CNPJ direto
                        "email": "", # Maps raramente mostra email na lista
                        "phone": phone,
                        "website": "", # Precisaria clicar para ver
                        "address": {
                            "street": location,
                            "city": location.split(',')[0],
                            "state": "BR",
                            "zipCode": ""
                        },
                        "segment": keywords,
                        "employees": "N/A",
                        "revenue": "N/A",
                        "rating": rating,
                        "reviewsCount": 0,
                        "status": "valid" if phone else "unknown",
                        "source": "Google Maps Live",
                        "extractedAt": time.strftime("%Y-%m-%d %H:%M:%S")
                    })
                except Exception as e:
                    logging.error(f"Erro ao processar card {i}: {e}")
                    continue

        except Exception as e:
            logging.error(f"Erro fatal no scraper: {e}")
        finally:
            browser.close()

    return jsonify(leads)

@app.route('/api/people', methods=['POST'])
def scrape_people():
    """
    Scraper de Pessoas via Google Dorking (LinkedIn/Sites Públicos)
    Query: site:linkedin.com/in "Cargo" "Empresa" "Local"
    """
    data = request.json
    job_titles = data.get('jobTitles', [])
    company = data.get('company', '')
    location = data.get('location', '')
    
    query_parts = ["site:linkedin.com/in"]
    if company: query_parts.append(f'"{company}"')
    if location: query_parts.append(f'"{location}"')
    if job_titles: 
        jobs_or = " OR ".join([f'"{j}"' for j in job_titles])
        query_parts.append(f"({jobs_or})")
    
    search_query = " ".join(query_parts)
    logging.info(f"Google Dorking People: {search_query}")
    
    people = []
    
    with sync_playwright() as p:
        browser, context = get_browser_context(p)
        page = context.new_page()
        
        try:
            page.goto(f"https://www.google.com/search?q={search_query}&num=50&hl=pt-BR")
            page.wait_for_selector("#search")
            random_sleep()
            
            results = page.locator("div.g").all()
            
            for i, res in enumerate(results):
                try:
                    title_el = res.locator("h3")
                    link_el = res.locator("a").first
                    snippet_el = res.locator("div[style*='-webkit-line-clamp']")
                    
                    if title_el.count() > 0:
                        full_title = title_el.inner_text()
                        # Formato comum: "Nome - Cargo - Empresa | LinkedIn"
                        parts = full_title.split(" - ")
                        name = parts[0]
                        role = parts[1] if len(parts) > 1 else "Profissional"
                        
                        link = link_el.get_attribute("href")
                        snippet = snippet_el.inner_text() if snippet_el.count() > 0 else ""
                        
                        # Tenta achar email no snippet (Dorking avançado)
                        email = ""
                        if "@" in snippet:
                            words = snippet.split()
                            for w in words:
                                if "@" in w and "." in w:
                                    email = w.strip(".,")
                                    break
                        
                        people.append({
                            "id": str(i),
                            "name": name,
                            "title": role,
                            "company": company or "LinkedIn Profile",
                            "location": location or "Brasil",
                            "linkedinUrl": link,
                            "email": email,
                            "phone": "",
                            "emailStatus": "verified" if email else "unavailable",
                            "isRevealed": bool(email)
                        })
                except:
                    continue
                    
        except Exception as e:
            logging.error(f"Erro no Dorking: {e}")
        finally:
            browser.close()
            
    return jsonify(people)

@app.route('/api/whatsapp', methods=['POST'])
def scrape_whatsapp():
    """
    Scraper de WhatsApp via Google Dorking em Redes Sociais
    Query: site:instagram.com OR site:facebook.com "chat.whatsapp.com" "Nicho"
    """
    data = request.json
    niche = data.get('niche', '')
    location = data.get('location', '')
    limit = int(data.get('limit', 50))
    
    # Busca links de grupos ou números expostos
    search_query = f'(site:instagram.com OR site:facebook.com) "{niche}" "{location}" "whatsapp"'
    
    leads = []
    
    with sync_playwright() as p:
        browser, context = get_browser_context(p)
        page = context.new_page()
        
        try:
            page.goto(f"https://www.google.com/search?q={search_query}&num={min(limit, 100)}&hl=pt-BR")
            random_sleep()
            
            results = page.locator("div.g").all()
            
            for i, res in enumerate(results):
                try:
                    text = res.inner_text()
                    
                    # Regex simples para achar celular BR no texto (11 9xxxx-xxxx)
                    import re
                    phones = re.findall(r'\(?\d{2}\)?\s?9?\d{4}-?\d{4}', text)
                    
                    for phone in phones:
                        clean_phone = re.sub(r'\D', '', phone)
                        if len(clean_phone) >= 10:
                            leads.append({
                                "id": f"{i}-{clean_phone}",
                                "phoneNumber": "55" + clean_phone,
                                "formattedNumber": phone,
                                "ownerName": f"Lead {niche}",
                                "source": "Google Social Search",
                                "hasWhatsapp": True,
                                "status": "new"
                            })
                except:
                    continue
        except Exception as e:
            logging.error(e)
        finally:
            browser.close()
            
    # Remove duplicados
    unique_leads = {l['phoneNumber']: l for l in leads}.values()
    return jsonify(list(unique_leads))

@app.route('/api/send-email', methods=['POST'])
def send_email():
    """
    Disparador Real via SMTP
    """
    data = request.json
    smtp_config = data.get('smtp') # { host, port, user, pass }
    campaign = data.get('campaign') # { subject, body, recipients: [] }
    
    success_count = 0
    errors = []
    
    try:
        server = smtplib.SMTP(smtp_config['host'], int(smtp_config['port']))
        server.starttls()
        server.login(smtp_config['user'], smtp_config['pass'])
        
        for recipient in campaign['recipients']:
            try:
                msg = MIMEMultipart()
                msg['From'] = smtp_config['user']
                msg['To'] = recipient['email']
                msg['Subject'] = campaign['subject'].replace('{{nome}}', recipient.get('name', ''))
                
                body = campaign['body'].replace('{{nome}}', recipient.get('name', ''))
                msg.attach(MIMEText(body, 'html'))
                
                server.send_message(msg)
                success_count += 1
                time.sleep(1) # Delay anti-spam básico
            except Exception as e:
                errors.append(f"Erro ao enviar para {recipient['email']}: {str(e)}")
                
        server.quit()
        return jsonify({"status": "completed", "sent": success_count, "errors": errors})
        
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    print("--- SennesScrapper Backend ---")
    print("Rodando em http://localhost:5000")
    print("Para parar, pressione CTRL+C")
    app.run(debug=True, port=5000)
