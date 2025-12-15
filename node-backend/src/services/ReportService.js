/**
 * Servicio de Reportes
 * Genera reportes en PDF y Excel con logo
 */
const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

class ReportService {
    constructor() {
        this.logoPath = path.join(__dirname, '../../assets/logo.png');
    }

    // Generar reporte de ventas en PDF
    async generateSalesPDF(ventas, titulo = 'Reporte de Ventas') {
        return new Promise((resolve, reject) => {
            const doc = new PDFDocument({ margin: 50 });
            const chunks = [];

            doc.on('data', chunk => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);

            // Logo
            if (fs.existsSync(this.logoPath)) {
                doc.image(this.logoPath, 50, 45, { width: 50 });
            }

            // Título
            doc.fontSize(20).text(titulo, 110, 50);
            doc.fontSize(10).text(`Generado: ${new Date().toLocaleDateString('es-MX')}`, 110, 75);

            doc.moveDown(2);

            // Tabla de ventas
            let y = 130;
            doc.fontSize(10);

            // Encabezados
            doc.font('Helvetica-Bold');
            doc.text('Fecha', 50, y);
            doc.text('Vendedor', 130, y);
            doc.text('Cliente', 250, y);
            doc.text('Total', 400, y);

            doc.moveTo(50, y + 15).lineTo(550, y + 15).stroke();
            y += 25;

            // Datos
            doc.font('Helvetica');
            let totalGeneral = 0;

            ventas.forEach(venta => {
                if (y > 700) {
                    doc.addPage();
                    y = 50;
                }

                const fecha = new Date(venta.fecha).toLocaleDateString('es-MX');
                doc.text(fecha, 50, y);
                doc.text(venta.vendedorNombre || 'N/A', 130, y, { width: 110 });
                doc.text(venta.cliente || 'N/A', 250, y, { width: 140 });
                doc.text(`$${(venta.total || 0).toFixed(2)}`, 400, y);

                totalGeneral += venta.total || 0;
                y += 20;
            });

            // Total
            doc.moveTo(50, y).lineTo(550, y).stroke();
            y += 10;
            doc.font('Helvetica-Bold');
            doc.text('TOTAL GENERAL:', 300, y);
            doc.text(`$${totalGeneral.toFixed(2)}`, 400, y);

            // Pie de página
            doc.fontSize(8).text(
                'Sistema de Ventas - Reporte generado automáticamente',
                50,
                doc.page.height - 50,
                { align: 'center' }
            );

            doc.end();
        });
    }

    // Generar reporte de ventas en Excel
    async generateSalesExcel(ventas, titulo = 'Reporte de Ventas') {
        const workbook = new ExcelJS.Workbook();
        workbook.creator = 'Sistema de Ventas';
        workbook.created = new Date();

        const sheet = workbook.addWorksheet('Ventas');

        // Logo (si existe)
        if (fs.existsSync(this.logoPath)) {
            const logoId = workbook.addImage({
                filename: this.logoPath,
                extension: 'png'
            });
            sheet.addImage(logoId, 'A1:B3');
        }

        // Título
        sheet.mergeCells('C1:F1');
        sheet.getCell('C1').value = titulo;
        sheet.getCell('C1').font = { size: 16, bold: true };
        sheet.getCell('C1').alignment = { horizontal: 'center' };

        // Fecha
        sheet.mergeCells('C2:F2');
        sheet.getCell('C2').value = `Generado: ${new Date().toLocaleDateString('es-MX')}`;

        // Encabezados
        const headerRow = sheet.getRow(5);
        headerRow.values = ['ID', 'Fecha', 'Vendedor', 'Cliente', 'Productos', 'Total'];
        headerRow.font = { bold: true };
        headerRow.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF4472C4' }
        };
        headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };

        // Anchos de columna
        sheet.columns = [
            { key: 'id', width: 25 },
            { key: 'fecha', width: 15 },
            { key: 'vendedor', width: 20 },
            { key: 'cliente', width: 20 },
            { key: 'productos', width: 10 },
            { key: 'total', width: 15 }
        ];

        // Datos
        let totalGeneral = 0;
        ventas.forEach((venta, index) => {
            const row = sheet.getRow(6 + index);
            row.values = [
                venta.id,
                new Date(venta.fecha).toLocaleDateString('es-MX'),
                venta.vendedorNombre || 'N/A',
                venta.cliente || 'N/A',
                venta.productos ? venta.productos.length : 0,
                venta.total || 0
            ];

            // Formato moneda
            row.getCell(6).numFmt = '"$"#,##0.00';
            totalGeneral += venta.total || 0;
        });

        // Total
        const totalRow = sheet.getRow(6 + ventas.length + 1);
        totalRow.getCell(5).value = 'TOTAL:';
        totalRow.getCell(5).font = { bold: true };
        totalRow.getCell(6).value = totalGeneral;
        totalRow.getCell(6).numFmt = '"$"#,##0.00';
        totalRow.getCell(6).font = { bold: true };

        return workbook.xlsx.writeBuffer();
    }

    // Generar reporte de productos en PDF
    async generateProductsPDF(productos, titulo = 'Catálogo de Productos') {
        return new Promise((resolve, reject) => {
            const doc = new PDFDocument({ margin: 50 });
            const chunks = [];

            doc.on('data', chunk => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);

            // Logo
            if (fs.existsSync(this.logoPath)) {
                doc.image(this.logoPath, 50, 45, { width: 50 });
            }

            // Título
            doc.fontSize(20).text(titulo, 110, 50);
            doc.fontSize(10).text(`Total: ${productos.length} productos`, 110, 75);

            doc.moveDown(2);

            let y = 130;
            doc.fontSize(9);

            // Encabezados
            doc.font('Helvetica-Bold');
            doc.text('Código', 50, y);
            doc.text('Nombre', 100, y);
            doc.text('Categoría', 280, y);
            doc.text('Stock', 380, y);
            doc.text('Precio', 430, y);

            doc.moveTo(50, y + 12).lineTo(550, y + 12).stroke();
            y += 20;

            doc.font('Helvetica');
            productos.forEach(prod => {
                if (y > 720) {
                    doc.addPage();
                    y = 50;
                }

                doc.text(prod.id?.toString() || '', 50, y, { width: 45 });
                doc.text(prod.nombre || '', 100, y, { width: 175 });
                doc.text(prod.categoria || '', 280, y, { width: 95 });
                doc.text(prod.stock?.toString() || '0', 380, y);
                doc.text(`$${(prod.precio || 0).toFixed(2)}`, 430, y);

                y += 15;
            });

            doc.end();
        });
    }

    // Generar reporte de productos en Excel
    async generateProductsExcel(productos, titulo = 'Catálogo de Productos') {
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet('Productos');

        // Logo
        if (fs.existsSync(this.logoPath)) {
            const logoId = workbook.addImage({
                filename: this.logoPath,
                extension: 'png'
            });
            sheet.addImage(logoId, 'A1:B3');
        }

        // Título
        sheet.mergeCells('C1:F1');
        sheet.getCell('C1').value = titulo;
        sheet.getCell('C1').font = { size: 16, bold: true };

        // Encabezados
        const headerRow = sheet.getRow(5);
        headerRow.values = ['ID', 'Nombre', 'Descripción', 'Categoría', 'Stock', 'Precio'];
        headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
        headerRow.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF4472C4' }
        };

        sheet.columns = [
            { width: 10 },
            { width: 30 },
            { width: 40 },
            { width: 15 },
            { width: 10 },
            { width: 12 }
        ];

        // Datos
        productos.forEach((prod, index) => {
            const row = sheet.getRow(6 + index);
            row.values = [
                prod.id,
                prod.nombre,
                prod.descripcion || '',
                prod.categoria,
                prod.stock,
                prod.precio
            ];
            row.getCell(6).numFmt = '"$"#,##0.00';
        });

        return workbook.xlsx.writeBuffer();
    }

    // Generar reporte de usuarios en PDF
    async generateUsersPDF(usuarios, titulo = 'Reporte de Usuarios') {
        return new Promise((resolve, reject) => {
            const doc = new PDFDocument({ margin: 50 });
            const chunks = [];

            doc.on('data', chunk => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);

            if (fs.existsSync(this.logoPath)) {
                doc.image(this.logoPath, 50, 45, { width: 50 });
            }

            doc.fontSize(20).text(titulo, 110, 50);
            doc.moveDown(2);

            let y = 130;

            doc.font('Helvetica-Bold').fontSize(10);
            doc.text('Nombre', 50, y);
            doc.text('Email', 200, y);
            doc.text('Rol', 380, y);
            doc.text('Estado', 480, y);

            doc.moveTo(50, y + 15).lineTo(550, y + 15).stroke();
            y += 25;

            doc.font('Helvetica');
            usuarios.forEach(user => {
                if (y > 700) {
                    doc.addPage();
                    y = 50;
                }

                doc.text(user.nombre || '', 50, y, { width: 145 });
                doc.text(user.email || '', 200, y, { width: 175 });
                doc.text(user.rol || '', 380, y);
                doc.text(user.activo ? 'Activo' : 'Inactivo', 480, y);

                y += 20;
            });

            doc.end();
        });
    }
}

module.exports = new ReportService();
