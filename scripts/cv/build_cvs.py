"""Genera las hojas de vida públicas del sitio (public/cv/cv-{es,en,fr}.pdf).

Versión pública: sin teléfono, sin nombres de equipos ni clientes, sin datos de SAP
y con las cifras internas solo en porcentajes o proporciones.

Uso:  python3 scripts/cv/build_cvs.py
Requiere Google Chrome instalado (se usa en modo headless para imprimir a PDF).
"""
import html
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT_HTML = ROOT / 'scripts' / 'cv' / 'html'
OUT_PDF = ROOT / 'public' / 'cv'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

CSS = """
@page { size: Letter; margin: 14mm 16mm; }
body { font-family: "Helvetica Neue", Arial, sans-serif; font-size: 9.7pt; line-height: 1.35; color: #1d1d1f; margin: 0; }
header { text-align: center; border-bottom: 2px solid #12455e; padding-bottom: 7px; margin-bottom: 9px; }
h1 { font-size: 20pt; margin: 0; color: #12455e; letter-spacing: .3px; }
.rol { font-size: 10.6pt; margin: 2px 0 4px; color: #333; }
.contacto { font-size: 9.2pt; color: #444; }
.contacto a { color: #12455e; text-decoration: none; }
h2 { font-size: 10.6pt; text-transform: uppercase; letter-spacing: .8px; color: #12455e; border-bottom: 1px solid #c6d6de; padding-bottom: 2px; margin: 11px 0 5px; }
.item { margin-bottom: 7px; break-inside: avoid; }
.t { font-weight: 700; }
.m { color: #555; font-size: 9.3pt; }
.fechas { font-weight: 700; color: #12455e; }
ul { margin: 3px 0 0 0; padding-left: 16px; }
li { margin: 1.5px 0; }
p { margin: 0 0 6px; }
.cifras { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 6px 0 4px; }
.cifra { background: #eef4f7; border-left: 3px solid #12455e; padding: 5px 7px; }
.cifra b { display: block; font-size: 12.5pt; color: #12455e; }
.cifra span { font-size: 8.5pt; color: #444; }
.tec { color: #555; font-size: 9pt; font-style: italic; }
.habil td { vertical-align: top; padding: 2px 8px 2px 0; }
.habil td:first-child { font-weight: 700; white-space: nowrap; color: #12455e; }
table { border-collapse: collapse; width: 100%; }
"""

CONTACT = ('Medellín, Colombia · <a href="mailto:cdavid.jaramillo@gmail.com">cdavid.jaramillo@gmail.com</a> · '
           '<a href="https://cdavidjaramillo.tech">cdavidjaramillo.tech</a> · '
           '<a href="https://www.linkedin.com/in/cdavidjaramillo/">linkedin.com/in/cdavidjaramillo</a> · '
           '<a href="https://github.com/Cdavid703">github.com/Cdavid703</a>')

T = {
 'es': {
  'title': 'Hoja de vida',
  'rol': 'Automatización de procesos financieros · Order to Cash · Python · SAP · Desarrollo web · Ingeniero industrial',
  'h_perfil': 'Perfil profesional',
  'perfil': [
   'Ingeniero industrial y analista de conciliaciones Order to Cash en <b>Amrize (antes Holcim)</b> desde 2023, con equipos de Canadá y Estados Unidos. Conozco las cuentas por cobrar de punta a punta: notas crédito y débito, pagos incompletos, aplicación de pagos, recaudo, disputas y factoring. Con ese conocimiento me convertí en quien desarrolla las herramientas del equipo.',
   'Empecé en 2023 con macros de Excel y hoy diseño, construyo, publico y mantengo <b>aplicaciones de escritorio conectadas a SAP</b>, con pruebas y actualización automática. En 2026 mis automatizaciones ahorraron <b>más de 11 veces la meta</b> del equipo, según un Time Motion Study. Fuera del trabajo construyo productos web y móviles propios y soy docente de inglés.',
  ],
  'cifras': [('&gt;11×', 'la meta de ahorro de 2026'), ('3 apps', 'en producción conectadas a SAP'), ('−97 %', 'de tiempo en lotes de refacturación'), ('91,6 %', 'de efectividad en investigación de pagos')],
  'h_exp': 'Experiencia profesional',
  'jobs': [
   ('Analista de Conciliaciones O2C y desarrollador de automatización · Amrize (antes Holcim)', 'Medellín · Equipos de Canadá y Estados Unidos', 'Marzo de 2023 – actualidad', [
     'Conciliación de cuentas por cobrar en SAP ECC (SD y FI-AR): créditos, débitos y refacturaciones, pagos incompletos, aplicación de pagos, disputas y recaudo.',
     '<b>Charly</b>: app de escritorio que genera notas crédito y débito desde SAP, una por una o en lote. Calcula los impuestos de Canadá y verifica flete y recargos en el PDF de la factura. −97 % de tiempo en lotes y −60 % a −80 % por documento.',
     '<b>Disputes Analyzer</b>: explica por qué un cliente pagó de menos y qué facturas explican un pago, con un algoritmo de subset-sum, OCR local y procesamiento en lote. 91,6 % de efectividad y −83 % de tiempo por caso.',
     '<b>Cash Receipts Automation</b>: reemplazó una macro VBA inestable. El reporte de recaudo bajó un 81 % de tiempo y coincidió al 100 % con los históricos en las pruebas.',
     'Indicadores de disputas en Google Apps Script (−85 % de tiempo, auditoría de fórmulas sin diferencias), factoring con VBA y SAP, y agentes de IA que investigan en SAP en modo de solo lectura.',
     'Levantamiento de requerimientos, pruebas de aceptación (UAT), soporte con Issue Log y pruebas automatizadas con pytest. Reconocimientos TOP CREW (2026) y Merit Recognition (2025).',
   ]),
   ('Docente de inglés · ITM e Institución Universitaria de Envigado', 'Medellín y Envigado · cátedra en paralelo con Amrize', 'Febrero de 2025 – 2026', [
     'Cursos de inglés para estudiantes universitarios y adultos. Creé <b>Jaralingua</b>, la plataforma web que uso en clase.',
   ]),
   ('Docente de inglés · Escuela Empresarial de Educación', 'Medellín', 'Marzo de 2022 – diciembre de 2024', []),
  ],
  'h_proy': 'Productos propios',
  'proys': [
   ('DeliStars', 'plataforma de domicilios para una cadena de comidas rápidas: web, API, app para iPhone y Android, CarPlay y Apple Watch.', 'React · Vite · Express · PostgreSQL · Firebase · React Native · Swift'),
   ('Jaralingua', 'plataforma para aprender inglés y francés con actividades, coaches de voz, evaluación de pronunciación y exámenes.', 'JavaScript · Python · SQLite · ElevenLabs'),
   ('Glowen y Guardia Real de Antioquia', 'tienda en línea de cosmética coreana y portal de una banda con 10 roles.', 'Next.js · TypeScript · Firestore'),
  ],
  'h_hab': 'Habilidades técnicas',
  'habs': [
   ('Lenguajes', 'Python (principal), JavaScript y TypeScript, VBA, Google Apps Script, VBScript, HTML y CSS, PowerShell. C#, SQL y Kotlin en formación.'),
   ('SAP', 'SAP ECC SD y FI-AR. SAP GUI Scripting desde Python, VBA y VBScript.'),
   ('Desarrollo', 'Flask, pandas, openpyxl, pywebview, PyInstaller, Playwright, React, Next.js, React Native, Firebase, Supabase.'),
   ('Calidad', 'pytest, Git y GitHub, versionado semántico, validación contra datos históricos, UAT.'),
   ('Datos e IA', 'Google Workspace y sus APIs, Excel avanzado, Looker Studio. Desarrollo asistido por IA: Claude Code, Codex, GitHub Copilot.'),
   ('Métodos', 'Lean Six Sigma, Time Motion Study, levantamiento de requerimientos, mejora continua.'),
  ],
  'h_edu': 'Formación académica',
  'edu': [
   'Ingeniero Industrial · Fundación de Educación Superior San José · diciembre de 2023',
   'Tecnólogo en Gestión Contable y Tributaria · FESSANJOSE · 2022',
   'Tecnólogo en Gestión Empresarial · FESSANJOSE · 2022',
   'Técnico en Desarrollo de Software · CENSA · en curso',
   'Diplomado en Big Data y Analítica de Datos (120 h, 2023) · Python (Platzi, 2024) · Lean Six Sigma (Holcim)',
  ],
  'h_idi': 'Idiomas',
  'idi': 'Español nativo · <b>Francés C1</b> (DALF C1) · <b>Inglés B2</b> (Oxford Placement Test). Trabajo a diario con equipos de Canadá y Estados Unidos.',
 },
 'en': {
  'title': 'Resume',
  'rol': 'Finance Process Automation · Order to Cash · Python · SAP · Web Development · Industrial Engineer',
  'h_perfil': 'Profile',
  'perfil': [
   'Industrial engineer and Order to Cash reconciliation analyst at <b>Amrize (formerly Holcim)</b> since 2023, working with teams in Canada and the US. I know accounts receivable end to end — credit and debit memos, short payments, cash application, collections, disputes and factoring — and that knowledge made me the person who builds the team’s tools.',
   'I started with Excel macros in 2023. Today I design, build, release and maintain <b>SAP-connected desktop applications</b> with automated tests and auto-update. In 2026 my automations saved <b>more than 11 times the team target</b>, validated with a Time Motion Study. Outside work I build my own web and mobile products and teach English.',
  ],
  'cifras': [('&gt;11×', 'the 2026 savings target'), ('3 apps', 'in production, connected to SAP'), ('−97%', 'time on rebill batches'), ('91.6%', 'effectiveness in payment investigation')],
  'h_exp': 'Experience',
  'jobs': [
   ('O2C Reconciliation Analyst & Automation Developer · Amrize (formerly Holcim)', 'Medellín · Teams in Canada and the US', 'March 2023 – present', [
     'Accounts receivable reconciliation in SAP ECC (SD and FI-AR): credits, debits and rebills, short payments, cash application, disputes and cash receipts.',
     '<b>Charly</b>: desktop app that creates credit and debit memos from SAP, one by one or in bulk. Applies Canadian taxes and checks freight and surcharges in the invoice PDF. −97% time on batches and −60% to −80% per document.',
     '<b>Disputes Analyzer</b>: explains why a customer short-paid and which invoices a payment covers, using a subset-sum algorithm, local OCR and batch processing. 91.6% effectiveness and −83% time per case.',
     '<b>Cash Receipts Automation</b>: replaced an unstable VBA macro. The cash receipts report takes 81% less time and matched historical reports 100% in testing.',
     'Dispute KPIs in Google Apps Script (−85% time, formula audit with zero differences), factoring with VBA and SAP, and AI agents that investigate in SAP in read-only mode.',
     'Requirements gathering, user acceptance testing, issue-log support and automated tests with pytest. TOP CREW (2026) and Merit Recognition (2025).',
   ]),
   ('English Teacher · ITM and Institución Universitaria de Envigado', 'Medellín and Envigado · part-time alongside Amrize', 'February 2025 – 2026', [
     'English courses for university students and adults. I built <b>Jaralingua</b>, the web platform I use in class.',
   ]),
   ('English Teacher · Escuela Empresarial de Educación', 'Medellín', 'March 2022 – December 2024', []),
  ],
  'h_proy': 'Own products',
  'proys': [
   ('DeliStars', 'delivery platform for a fast food chain: web, API, iPhone and Android app, CarPlay and Apple Watch.', 'React · Vite · Express · PostgreSQL · Firebase · React Native · Swift'),
   ('Jaralingua', 'English and French learning platform with activities, voice coaches, pronunciation scoring and exams.', 'JavaScript · Python · SQLite · ElevenLabs'),
   ('Glowen and Guardia Real de Antioquia', 'Korean skincare online store and a band portal with 10 roles.', 'Next.js · TypeScript · Firestore'),
  ],
  'h_hab': 'Technical skills',
  'habs': [
   ('Languages', 'Python (main), JavaScript and TypeScript, VBA, Google Apps Script, VBScript, HTML and CSS, PowerShell. C#, SQL and Kotlin in training.'),
   ('SAP', 'SAP ECC SD and FI-AR. SAP GUI Scripting from Python, VBA and VBScript.'),
   ('Development', 'Flask, pandas, openpyxl, pywebview, PyInstaller, Playwright, React, Next.js, React Native, Firebase, Supabase.'),
   ('Quality', 'pytest, Git and GitHub, semantic versioning, validation against historical data, UAT.'),
   ('Data & AI', 'Google Workspace and its APIs, advanced Excel, Looker Studio. AI-assisted development: Claude Code, Codex, GitHub Copilot.'),
   ('Methods', 'Lean Six Sigma, Time Motion Study, requirements gathering, continuous improvement.'),
  ],
  'h_edu': 'Education',
  'edu': [
   'B.Sc. Industrial Engineering · Fundación de Educación Superior San José · December 2023',
   'Technologist in Accounting and Tax Management · FESSANJOSE · 2022',
   'Technologist in Business Management · FESSANJOSE · 2022',
   'Software Development Technician · CENSA · in progress',
   'Big Data & Data Analytics diploma (120 h, 2023) · Python (Platzi, 2024) · Lean Six Sigma (Holcim)',
  ],
  'h_idi': 'Languages',
  'idi': 'Spanish (native) · <b>French C1</b> (DALF C1) · <b>English B2</b> (Oxford Placement Test). I work daily with teams in Canada and the US.',
 },
 'fr': {
  'title': 'CV',
  'rol': 'Automatisation des processus financiers · Order to Cash · Python · SAP · Développement web · Ingénieur industriel',
  'h_perfil': 'Profil',
  'perfil': [
   'Ingénieur industriel et analyste en rapprochements Order to Cash chez <b>Amrize (anciennement Holcim)</b> depuis 2023, avec des équipes au Canada et aux États-Unis. Je connais les comptes clients de bout en bout — notes de crédit et de débit, paiements partiels, affectation des encaissements, recouvrement, litiges et affacturage — et c’est ce qui a fait de moi celui qui développe les outils de l’équipe.',
   'J’ai commencé en 2023 avec des macros Excel. Aujourd’hui, je conçois, développe, publie et maintiens des <b>applications de bureau connectées à SAP</b>, avec tests et mise à jour automatiques. En 2026, mes automatisations ont économisé <b>plus de 11 fois l’objectif</b> de l’équipe, selon une étude Time Motion. En dehors du travail, je crée mes propres produits web et mobiles et j’enseigne l’anglais.',
  ],
  'cifras': [('&gt;11×', 'l’objectif d’économies 2026'), ('3 apps', 'en production, connectées à SAP'), ('−97 %', 'de temps sur les lots de refacturation'), ('91,6 %', 'd’efficacité dans l’analyse des paiements')],
  'h_exp': 'Expérience professionnelle',
  'jobs': [
   ('Analyste rapprochements O2C et développeur en automatisation · Amrize (anciennement Holcim)', 'Medellín · Équipes au Canada et aux États-Unis', 'Mars 2023 – aujourd’hui', [
     'Rapprochement des comptes clients dans SAP ECC (SD et FI-AR) : crédits, débits et refacturations, paiements partiels, affectation des encaissements, litiges et encaissements.',
     '<b>Charly</b> : application de bureau qui génère les notes de crédit et de débit depuis SAP, à l’unité ou en lot. Applique les taxes canadiennes et vérifie le transport et les surcharges dans le PDF de la facture. −97 % de temps sur les lots et −60 % à −80 % par document.',
     '<b>Disputes Analyzer</b> : explique pourquoi un client a payé moins et quelles factures correspondent à un paiement, avec un algorithme subset-sum, un OCR local et le traitement en lot. 91,6 % d’efficacité et −83 % de temps par dossier.',
     '<b>Cash Receipts Automation</b> : a remplacé une macro VBA instable. Le rapport d’encaissements prend 81 % de temps en moins et concorde à 100 % avec l’historique lors des tests.',
     'Indicateurs de litiges en Google Apps Script (−85 % de temps, audit des formules sans écart), affacturage avec VBA et SAP, et agents d’IA qui enquêtent dans SAP en lecture seule.',
     'Recueil des besoins, tests d’acceptation (UAT), suivi des demandes et tests automatisés avec pytest. Reconnaissances TOP CREW (2026) et Merit Recognition (2025).',
   ]),
   ('Enseignant d’anglais · ITM et Institución Universitaria de Envigado', 'Medellín et Envigado · en parallèle avec Amrize', 'Février 2025 – 2026', [
     'Cours d’anglais pour étudiants universitaires et adultes. J’ai créé <b>Jaralingua</b>, la plateforme web que j’utilise en classe.',
   ]),
   ('Enseignant d’anglais · Escuela Empresarial de Educación', 'Medellín', 'Mars 2022 – décembre 2024', []),
  ],
  'h_proy': 'Produits personnels',
  'proys': [
   ('DeliStars', 'plateforme de livraison pour une chaîne de restauration rapide : web, API, app iPhone et Android, CarPlay et Apple Watch.', 'React · Vite · Express · PostgreSQL · Firebase · React Native · Swift'),
   ('Jaralingua', 'plateforme pour apprendre l’anglais et le français avec activités, coachs vocaux, évaluation de la prononciation et examens.', 'JavaScript · Python · SQLite · ElevenLabs'),
   ('Glowen et Guardia Real de Antioquia', 'boutique en ligne de cosmétiques coréens et portail d’un orchestre avec 10 rôles.', 'Next.js · TypeScript · Firestore'),
  ],
  'h_hab': 'Compétences techniques',
  'habs': [
   ('Langages', 'Python (principal), JavaScript et TypeScript, VBA, Google Apps Script, VBScript, HTML et CSS, PowerShell. C#, SQL et Kotlin en formation.'),
   ('SAP', 'SAP ECC SD et FI-AR. SAP GUI Scripting depuis Python, VBA et VBScript.'),
   ('Développement', 'Flask, pandas, openpyxl, pywebview, PyInstaller, Playwright, React, Next.js, React Native, Firebase, Supabase.'),
   ('Qualité', 'pytest, Git et GitHub, versionnage sémantique, validation sur données historiques, UAT.'),
   ('Données et IA', 'Google Workspace et ses API, Excel avancé, Looker Studio. Développement assisté par IA : Claude Code, Codex, GitHub Copilot.'),
   ('Méthodes', 'Lean Six Sigma, étude Time Motion, recueil des besoins, amélioration continue.'),
  ],
  'h_edu': 'Formation',
  'edu': [
   'Ingénieur industriel · Fundación de Educación Superior San José · décembre 2023',
   'Technologue en gestion comptable et fiscale · FESSANJOSE · 2022',
   'Technologue en gestion d’entreprise · FESSANJOSE · 2022',
   'Technicien en développement logiciel · CENSA · en cours',
   'Diplôme Big Data et analytique (120 h, 2023) · Python (Platzi, 2024) · Lean Six Sigma (Holcim)',
  ],
  'h_idi': 'Langues',
  'idi': 'Espagnol (langue maternelle) · <b>Français C1</b> (DALF C1) · <b>Anglais B2</b> (Oxford Placement Test). Je travaille chaque jour avec des équipes au Canada et aux États-Unis.',
 },
}


def page(lang: str) -> str:
    d = T[lang]
    jobs = ''.join(
        f'<div class="item"><div class="t">{t}</div><div class="m">{m} · <span class="fechas">{f}</span></div>'
        + (('<ul>' + ''.join(f'<li>{b}</li>' for b in bs) + '</ul>') if bs else '') + '</div>'
        for t, m, f, bs in d['jobs'])
    proys = '<ul>' + ''.join(f'<li><b>{n}</b>: {desc} <span class="tec">{tec}</span></li>' for n, desc, tec in d['proys']) + '</ul>'
    habs = '<table class="habil">' + ''.join(f'<tr><td>{k}</td><td>{v}</td></tr>' for k, v in d['habs']) + '</table>'
    edu = '<ul>' + ''.join(f'<li>{e}</li>' for e in d['edu']) + '</ul>'
    cifras = '<div class="cifras">' + ''.join(f'<div class="cifra"><b>{v}</b><span>{l}</span></div>' for v, l in d['cifras']) + '</div>'
    perfil = ''.join(f'<p>{p}</p>' for p in d['perfil'])
    return f"""<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8">
<title>Carlos David Jaramillo Gallego – {html.escape(d['title'])}</title>
<style>{CSS}</style></head><body>
<header><h1>Carlos David Jaramillo Gallego</h1>
<div class="rol">{d['rol']}</div><div class="contacto">{CONTACT}</div></header>
<h2>{d['h_perfil']}</h2>{perfil}{cifras}
<h2>{d['h_exp']}</h2>{jobs}
<h2>{d['h_proy']}</h2>{proys}
<h2>{d['h_hab']}</h2>{habs}
<h2>{d['h_edu']}</h2>{edu}
<h2>{d['h_idi']}</h2><p>{d['idi']}</p>
</body></html>"""


def main() -> None:
    OUT_HTML.mkdir(parents=True, exist_ok=True)
    for lang in T:
        src = OUT_HTML / f'cv-{lang}.html'
        src.write_text(page(lang), encoding='utf-8')
        pdf = OUT_PDF / f'cv-{lang}.pdf'
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
                        f'--print-to-pdf={pdf}', src.as_uri()], check=True, capture_output=True)
        print('ok', pdf)


if __name__ == '__main__':
    main()
