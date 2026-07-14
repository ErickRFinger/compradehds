import os
from fpdf import FPDF

class CatalogPDF(FPDF):
    def header(self):
        # Background Header Banner (Dark Blue #0a192f)
        self.set_fill_color(10, 25, 47)
        self.rect(0, 0, 210, 42, 'F')
        
        # Amber Yellow Line
        self.set_fill_color(255, 176, 0)
        self.rect(0, 42, 210, 2, 'F')
        
        # Header text
        self.set_y(8)
        self.set_text_color(255, 176, 0) # Amber yellow
        self.set_font('Helvetica', 'B', 20)
        self.cell(0, 10, 'DiskPrice - TABELA DE VALORES', align='C')
        self.ln(8)
        
        self.set_text_color(255, 255, 255) # White
        self.set_font('Helvetica', 'B', 10)
        self.cell(0, 6, 'COMPRAMOS SEUS HDS E SSDS USADOS - PAGAMENTO NA HORA VIA PIX', align='C')
        self.ln(6)
        
        self.set_font('Helvetica', 'I', 9)
        self.cell(0, 5, 'Contatos: Erick (49) 92001-4159  |  Daniel (49) 98833-4201', align='C')
        
        # Reset y position for content
        self.set_y(52)

    def footer(self):
        # Position at 1.5 cm from bottom
        self.set_y(-15)
        self.set_font('Helvetica', 'I', 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, f'Pagina {self.page_no()}/{{nb}}  -  Tabela DiskPrice  -  Valores sujeitos a alteracao', align='C')

def create_catalog():
    pdf = CatalogPDF()
    pdf.alias_nb_pages()
    pdf.add_page()
    pdf.set_auto_page_break(auto=True, margin=15)
    
    # ---------------------------------------------------------
    # 1. PC HDs Section
    # ---------------------------------------------------------
    pdf.set_text_color(10, 25, 47) # Dark Blue
    pdf.set_font('Helvetica', 'B', 12)
    pdf.cell(0, 8, '1. HDs de PC (Desktop 3.5")', align='L')
    pdf.ln(7)
    
    # Headers and widths
    pc_headers = ['Capacidade', 'Marcas Aceitas', 'Sem Alerta', 'Com Alerta']
    pc_widths = [26, 102, 31, 31] # Total = 190 (page printable width is 190mm on A4 with 10mm margins)
    
    # Draw Table Header
    pdf.set_fill_color(255, 176, 0) # Amber yellow
    pdf.set_text_color(10, 25, 47) # Dark Blue
    pdf.set_font('Helvetica', 'B', 9)
    for header, width in zip(pc_headers, pc_widths):
        pdf.cell(width, 7, header, border=1, align='C', fill=True)
    pdf.ln()
    
    # Data rows
    pc_data = [
        ['500GB', 'Seagate, Hitachi, Samsung, WD, Toshiba', 'R$ 15,00', 'R$ 5,00'],
        ['1TB', 'Seagate, Hitachi, WD, Toshiba', 'R$ 70,00', 'R$ 10,00'],
        ['2TB', 'Seagate, Hitachi, WD, Toshiba', 'R$ 100,00', 'R$ 15,00'],
        ['3TB', 'Seagate, Hitachi, WD, Toshiba', 'R$ 170,00', 'R$ 15,00'],
        ['4TB', 'Seagate, Hitachi, WD, Toshiba', 'R$ 220,00', 'R$ 20,00'],
        ['6TB', 'Seagate, Hitachi, WD, Toshiba', 'R$ 300,00', 'R$ 20,00'],
        ['8TB', 'Seagate, Hitachi, WD, Toshiba', 'R$ 400,00', 'R$ 20,00'],
        ['10TB', 'Seagate, Hitachi, WD, Toshiba', 'R$ 500,00', 'R$ 30,00'],
        ['12TB', 'Seagate, Hitachi, WD, Toshiba', 'R$ 600,00', 'R$ 30,00'],
        ['16TB', 'Seagate, Hitachi, WD, Toshiba', 'R$ 800,00', 'R$ 30,00'],
    ]
    
    pdf.set_font('Helvetica', '', 8.5)
    for i, row in enumerate(pc_data):
        # Alternate row backgrounds
        bg_color = (245, 248, 250) if i % 2 == 1 else (255, 255, 255)
        pdf.set_fill_color(*bg_color)
        pdf.set_text_color(40, 40, 40)
        
        pdf.cell(pc_widths[0], 6.5, row[0], border=1, align='C', fill=True)
        pdf.cell(pc_widths[1], 6.5, f" {row[1]}", border=1, align='L', fill=True)
        pdf.cell(pc_widths[2], 6.5, row[2], border=1, align='C', fill=True)
        pdf.cell(pc_widths[3], 6.5, row[3], border=1, align='C', fill=True)
        pdf.ln()
        
    pdf.ln(5)
    
    # ---------------------------------------------------------
    # 2. Notebook HDs Section
    # ---------------------------------------------------------
    pdf.set_text_color(10, 25, 47)
    pdf.set_font('Helvetica', 'B', 12)
    pdf.cell(0, 8, '2. HDs de Notebook (Slim 2.5")', align='L')
    pdf.ln(7)
    
    nb_headers = ['Capacidade', 'Marcas Aceitas', 'Sem Alerta', 'Com Alerta*']
    nb_widths = [26, 102, 31, 31]
    
    # Table Header
    pdf.set_fill_color(255, 176, 0)
    pdf.set_text_color(10, 25, 47)
    pdf.set_font('Helvetica', 'B', 9)
    for header, width in zip(nb_headers, nb_widths):
        pdf.cell(width, 7, header, border=1, align='C', fill=True)
    pdf.ln()
    
    nb_data = [
        ['500GB', 'Todas as marcas - Incluindo Toshiba', 'R$ 15,00', 'R$ 5,00'],
        ['1TB', 'Todas as marcas - Incluindo Toshiba', 'R$ 60,00', 'R$ 10,00'],
        ['2TB', 'Todas as marcas - Incluindo Toshiba', 'R$ 60,00', 'R$ 15,00'],
    ]
    
    pdf.set_font('Helvetica', '', 8.5)
    for i, row in enumerate(nb_data):
        bg_color = (245, 248, 250) if i % 2 == 1 else (255, 255, 255)
        pdf.set_fill_color(*bg_color)
        pdf.set_text_color(40, 40, 40)
        
        pdf.cell(nb_widths[0], 6.5, row[0], border=1, align='C', fill=True)
        pdf.cell(nb_widths[1], 6.5, f" {row[1]}", border=1, align='L', fill=True)
        pdf.cell(nb_widths[2], 6.5, row[2], border=1, align='C', fill=True)
        pdf.cell(nb_widths[3], 6.5, row[3], border=1, align='C', fill=True)
        pdf.ln()
        
    pdf.ln(5)
    
    # ---------------------------------------------------------
    # 3. SSDs Section
    # ---------------------------------------------------------
    pdf.set_text_color(10, 25, 47)
    pdf.set_font('Helvetica', 'B', 12)
    pdf.cell(0, 8, '3. SSDs Satas e SSDs M.2 (NVMe)', align='L')
    pdf.ln(7)
    
    ssd_headers = ['Capacidade', 'Marcas Aceitas', 'Valor Pago (Sem Alerta)']
    ssd_widths = [35, 110, 45] # Total = 190
    
    # Table Header
    pdf.set_fill_color(255, 176, 0)
    pdf.set_text_color(10, 25, 47)
    pdf.set_font('Helvetica', 'B', 9)
    for header, width in zip(ssd_headers, ssd_widths):
        pdf.cell(width, 7, header, border=1, align='C', fill=True)
    pdf.ln()
    
    ssd_data = [
        ['240GB', 'SanDisk, WD Green, Kingston, ADATA', 'R$ 40,00'],
        ['480GB', 'SanDisk, WD Green, Kingston, ADATA', 'R$ 80,00'],
        ['960GB', 'SanDisk, WD Green, Kingston, ADATA', 'R$ 150,00'],
    ]
    
    pdf.set_font('Helvetica', '', 8.5)
    for i, row in enumerate(ssd_data):
        bg_color = (245, 248, 250) if i % 2 == 1 else (255, 255, 255)
        pdf.set_fill_color(*bg_color)
        pdf.set_text_color(40, 40, 40)
        
        pdf.cell(ssd_widths[0], 6.5, row[0], border=1, align='C', fill=True)
        pdf.cell(ssd_widths[1], 6.5, f" {row[1]}", border=1, align='L', fill=True)
        pdf.cell(ssd_widths[2], 6.5, row[2], border=1, align='C', fill=True)
        pdf.ln()
        
    pdf.ln(7)
    
    # ---------------------------------------------------------
    # 4. Important Notes Section
    # ---------------------------------------------------------
    # Draw a nice light warning card for notes
    pdf.set_fill_color(254, 251, 237) # Light yellow warning
    pdf.set_draw_color(255, 176, 0)   # Amber yellow border
    pdf.rect(10, pdf.get_y(), 190, 26, 'DF')
    
    pdf.set_y(pdf.get_y() + 2)
    pdf.set_text_color(10, 25, 47)
    pdf.set_font('Helvetica', 'B', 9.5)
    pdf.cell(0, 5, '  * Observacoes Importantes:', align='L')
    pdf.ln(5.5)
    
    pdf.set_font('Helvetica', '', 8.5)
    pdf.cell(0, 4, '  - Para HDs de notebook com alerta: compramos todas as marcas, exceto WD Blue (Western Digital Blue).', align='L')
    pdf.ln(4.5)
    pdf.cell(0, 4, '  - O estado "Com Alerta" refere-se a discos com setores defeituosos, bad blocks ou aviso amarelo no CrystalDiskInfo.', align='L')
    pdf.ln(4.5)
    pdf.cell(0, 4, '  - Pagamento instantaneo via PIX realizado logo apos a avaliacao e conferencia do hardware.', align='L')
    
    # Save PDF
    pdf.output("TABELA_DE_PRECOS.pdf")
    print("PDF catalog 'TABELA_DE_PRECOS.pdf' successfully generated!")

if __name__ == "__main__":
    create_catalog()
