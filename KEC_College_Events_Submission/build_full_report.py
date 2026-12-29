import os
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image, KeepTogether, PageBreak, HRFlowable
)
from reportlab.pdfgen import canvas

# Import modular section builders
from report_sections_1_to_8 import build_sections_1_to_8
from report_sections_9_to_16 import build_sections_9_to_16
from report_sections_17_to_23 import build_sections_17_to_23

PDF_PATH = r"D:\College Event\KEC_College_Events_Submission\KEC_College_Events_Complete_Project_Report.pdf"

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        if self._pageNumber == 1:
            return  # Suppress running header/footer on Cover Page

        self.saveState()
        self.setFont("Helvetica-Bold", 8)
        self.setFillColor(colors.HexColor("#1E3A8A"))

        # Running Header
        self.drawString(36, 814, "KUPPAM ENGINEERING COLLEGE (KEC)")
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748B"))
        self.drawRightString(559, 814, "College Events Website — Project Documentation Report")
        
        # Header Rule
        self.setStrokeColor(colors.HexColor("#CBD5E1"))
        self.setLineWidth(0.6)
        self.line(36, 808, 559, 808)

        # Running Footer Rule
        self.line(36, 44, 559, 44)
        
        # Running Footer
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748B"))
        self.drawString(36, 32, "Institutional Project Submission Report — Prepared for College Management")
        page_str = f"Page {self._pageNumber} of {page_count}"
        self.setFont("Helvetica-Bold", 8)
        self.setFillColor(colors.HexColor("#1E3A8A"))
        self.drawRightString(559, 32, page_str)
        self.restoreState()

def get_report_styles():
    styles = getSampleStyleSheet()
    
    navy = colors.HexColor("#1E3A8A")
    blue = colors.HexColor("#2563EB")
    dark = colors.HexColor("#0F172A")
    slate = colors.HexColor("#475569")
    
    styles.add(ParagraphStyle(
        'CoverTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=30,
        textColor=navy,
        alignment=1,
        spaceAfter=10
    ))

    styles.add(ParagraphStyle(
        'CoverSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=blue,
        alignment=1,
        spaceAfter=18
    ))

    styles.add(ParagraphStyle(
        'CoverMetaLabel',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=navy
    ))

    styles.add(ParagraphStyle(
        'CoverMetaVal',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13,
        textColor=dark
    ))

    styles.add(ParagraphStyle(
        'SecHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=14,
        leading=18,
        textColor=navy,
        spaceBefore=14,
        spaceAfter=6,
        keepWithNext=True
    ))

    styles.add(ParagraphStyle(
        'SubHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=15,
        textColor=blue,
        spaceBefore=10,
        spaceAfter=5,
        keepWithNext=True
    ))

    styles.add(ParagraphStyle(
        'SubSubHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13.5,
        textColor=dark,
        spaceBefore=8,
        spaceAfter=4,
        keepWithNext=True
    ))

    styles.add(ParagraphStyle(
        'ReportBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13.5,
        textColor=dark,
        spaceAfter=5
    ))

    styles.add(ParagraphStyle(
        'ReportBodyIndent',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13.5,
        textColor=dark,
        leftIndent=12,
        spaceAfter=4
    ))

    styles.add(ParagraphStyle(
        'BulletText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=dark,
        leftIndent=12,
        spaceAfter=3
    ))

    styles.add(ParagraphStyle(
        'CodeSnippet',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=7.5,
        leading=10,
        textColor=colors.HexColor("#1E293B"),
        leftIndent=8,
        spaceAfter=4
    ))

    styles.add(ParagraphStyle(
        'TblHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10.5,
        textColor=colors.white,
        alignment=0
    ))

    styles.add(ParagraphStyle(
        'TblCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.5,
        leading=10,
        textColor=dark
    ))

    styles.add(ParagraphStyle(
        'TblCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.5,
        leading=10,
        textColor=dark
    ))

    styles.add(ParagraphStyle(
        'ImgCaption',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11,
        textColor=navy,
        alignment=1,
        spaceBefore=4,
        spaceAfter=6
    ))

    styles.add(ParagraphStyle(
        'CalloutText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#1E3A8A"),
        spaceAfter=0
    ))

    styles.add(ParagraphStyle(
        'TOCItem',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=13.5,
        textColor=navy
    ))

    styles.add(ParagraphStyle(
        'TOCPage',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=13.5,
        textColor=slate,
        alignment=2
    ))

    return styles

def build_pdf():
    print("Initializing PDF generation...")
    os.makedirs(os.path.dirname(PDF_PATH), exist_ok=True)
    
    # 36pt = 0.5 inch margins
    doc = SimpleDocTemplate(
        PDF_PATH,
        pagesize=A4,
        leftMargin=36,
        rightMargin=36,
        topMargin=48,
        bottomMargin=54
    )

    styles = get_report_styles()
    story = []

    print("Building Sections 1 to 8...")
    story.extend(build_sections_1_to_8(styles))

    print("Building Sections 9 to 16...")
    story.extend(build_sections_9_to_16(styles))

    print("Building Sections 17 to 23...")
    story.extend(build_sections_17_to_23(styles))

    print(f"Total elements in document story: {len(story)}")
    print("Rendering PDF document with NumberedCanvas...")
    doc.build(story, canvasmaker=NumberedCanvas)
    print("PDF build complete!")

    if os.path.exists(PDF_PATH):
        file_size = os.path.getsize(PDF_PATH)
        print(f"SUCCESS: Generated PDF at '{PDF_PATH}' (Size: {file_size / (1024*1024):.2f} MB)")
    else:
        print("ERROR: PDF was not generated.")

if __name__ == "__main__":
    build_pdf()
