import React from 'react';
import { jsPDF } from 'jspdf';
import { useTracking } from '../../context/TrackingContext';

export function DownloadPDF() {
  const { timeTracking, responses, scores, formatTime, getAllData } = useTracking();

  const generatePDF = () => {
    const data = getAllData();
    const doc = new jsPDF();
    
    // Título principal
    doc.setFontSize(20);
    doc.setTextColor(33, 33, 33);
    doc.text('Reporte de Comprensión Lectora', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text('Plataforma ADDIE • 4° Primaria • Zootopia', 105, 28, { align: 'center' });
    
    // Fecha y hora
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    const fecha = new Date().toLocaleDateString('es-CO', { 
      year: 'numeric', month: 'long', day: 'numeric' 
    });
    const hora = new Date().toLocaleTimeString('es-CO');
    doc.text(`Fecha: ${fecha}`, 14, 38);
    doc.text(`Hora: ${hora}`, 14, 44);

    let yPosition = 55;

    // Información de cada nivel
    const niveles = [
      { id: 1, nombre: 'Recordar', icono: '🧠' },
      { id: 2, nombre: 'Comprender', icono: '💡' },
      { id: 3, nombre: 'Aplicar', icono: '🎨' },
      { id: 4, nombre: 'Analizar', icono: '🔍' },
      { id: 5, nombre: 'Evaluar', icono: '⭐' },
      { id: 6, nombre: 'Crear', icono: '🚀' }
    ];

    niveles.forEach((nivel) => {
      const timeData = data.timeTracking[nivel.id];
      const response = data.responses[nivel.id];
      const score = data.scores[nivel.id];
      const duration = timeData?.duration || 0;
      const isCompleted = data.completedLevels.includes(nivel.id);

      // Nueva página si es necesario
      if (yPosition > 250) {
        doc.addPage();
        yPosition = 20;
      }

      // Encabezado del nivel
      doc.setFillColor(isCompleted ? 220 : 240, isCompleted ? 255 : 240, isCompleted ? 220 : 240);
      doc.rect(14, yPosition, 182, 10, 'F');
      doc.setFontSize(12);
      doc.setTextColor(33, 33, 33);
      doc.setFont(undefined, 'bold');
      const estado = isCompleted ? '✅' : '⏳';
      doc.text(`${estado} ${nivel.icono} Nivel ${nivel.id}: ${nivel.nombre}`, 16, yPosition + 7);
      yPosition += 14;

      // Tiempo
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.setTextColor(80, 80, 80);
      doc.text(`⏱️ Tiempo: ${formatTime(duration)}`, 20, yPosition);
      yPosition += 7;

      // Puntaje
      if (score !== null && score !== undefined) {
        doc.text(`📊 Puntaje: ${score}${typeof score === 'number' ? '%' : ''}`, 20, yPosition);
        yPosition += 7;
      }

      // Respuestas
      if (response) {
        doc.text('📝 Respuestas:', 20, yPosition);
        yPosition += 7;

        if (typeof response === 'string') {
          const lines = doc.splitTextToSize(response, 165);
          lines.forEach(line => {
            if (yPosition > 270) {
              doc.addPage();
              yPosition = 20;
            }
            doc.setFontSize(9);
            doc.text(`   ${line}`, 22, yPosition);
            yPosition += 5;
          });
        } else if (typeof response === 'object') {
          Object.entries(response).forEach(([key, value]) => {
            if (yPosition > 270) {
              doc.addPage();
              yPosition = 20;
            }
            const text = `${key}: ${typeof value === 'object' ? JSON.stringify(value) : value}`;
            const lines = doc.splitTextToSize(text, 165);
            lines.forEach(line => {
              doc.setFontSize(9);
              doc.text(`   ${line}`, 22, yPosition);
              yPosition += 5;
            });
          });
        }
      }

      yPosition += 4;

      // Línea separadora
      doc.setDrawColor(200, 200, 200);
      doc.line(14, yPosition, 196, yPosition);
      yPosition += 6;
    });

    // Resumen final
    if (yPosition > 240) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFillColor(33, 150, 243);
    doc.rect(14, yPosition, 182, 8, 'F');
    doc.setFontSize(13);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text('📊 RESUMEN FINAL', 16, yPosition + 6);
    yPosition += 14;

    const completedCount = data.completedLevels.length;
    const totalTime = Object.values(data.timeTracking).reduce((sum, t) => sum + (t?.duration || 0), 0);
    const validScores = Object.values(data.scores).filter(s => s !== null && s !== undefined);

    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    doc.setTextColor(33, 33, 33);
    doc.text(`✅ Niveles completados: ${completedCount}/6`, 20, yPosition);
    yPosition += 8;
    doc.text(`⏱️ Tiempo total: ${formatTime(totalTime)}`, 20, yPosition);
    yPosition += 8;

    if (validScores.length > 0) {
      const avgScore = Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length);
      doc.text(`📊 Puntaje promedio: ${avgScore}%`, 20, yPosition);
    }

    // Descargar
    const fileName = `reporte-lectura-${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
  };

  return (
    <button
      onClick={generatePDF}
      className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all shadow-md font-medium text-sm"
      title="Descargar reporte en PDF"
    >
      <span>📄</span>
      <span className="hidden sm:inline">PDF</span>
    </button>
  );
}