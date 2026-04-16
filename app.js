/**
 * Dashboard de Rendimiento Escolar
 * Lógica de procesamiento y renderización
 */

const alumnos = [
    { nombre: "Juan", nota: 7 },
    { nombre: "Ana", nota: 9 },
    { nombre: "Luis", nota: 5 },
    { nombre: "María", nota: 8 }
];

document.addEventListener('DOMContentLoaded', () => {
    renderizarDashboard();
});

function renderizarDashboard() {
    // 1. Procesamiento de Datos
    const totalNotas = alumnos.reduce((total, alumno) => total + alumno.nota, 0);
    const promedio = totalNotas / alumnos.length;

    const mejorAlumno = alumnos.reduce((max, alumno) => (alumno.nota > max.nota ? alumno : max), alumnos[0]);
    const peorAlumno = alumnos.reduce((min, alumno) => (alumno.nota < min.nota ? alumno : min), alumnos[0]);

    // 2. Renderizar Tarjetas de Estadísticas
    const statsContainer = document.getElementById('stats-container');
    statsContainer.innerHTML = `
        <div class="card"><span>Promedio General</span><strong>${promedio.toFixed(2)}</strong></div>
        <div class="card"><span>Mejor Alumno</span><strong>${mejorAlumno.nombre} (${mejorAlumno.nota})</strong></div>
        <div class="card"><span>Alumno a Reforzar</span><strong>${peorAlumno.nombre} (${peorAlumno.nota})</strong></div>
    `;

    // 3. Renderizar Tabla de Alumnos
    const listaAlumnos = document.getElementById('lista-alumnos');
    let tablaHTML = `
        <table>
            <thead>
                <tr><th>Alumno</th><th>Nota</th></tr>
            </thead>
            <tbody>
    `;
    
    alumnos.forEach(alumno => {
        tablaHTML += `<tr><td>${alumno.nombre}</td><td>${alumno.nota}</td></tr>`;
    });
    
    tablaHTML += `</tbody></table>`;
    listaAlumnos.innerHTML = tablaHTML;

    // 4. Renderizar Gráfico de Barras
    const grafico = document.getElementById('grafico');
    grafico.innerHTML = ''; // Limpiar previo

    alumnos.forEach(alumno => {
        const barra = document.createElement('div');
        barra.className = 'barra';
        
        // Altura proporcional: nota * 10 (ej: nota 9 = 90% de altura)
        barra.style.height = (alumno.nota * 10) + '%';
        barra.title = alumno.nombre + ": " + alumno.nota;
        
        // Etiqueta de nombre bajo la barra (opcional para claridad)
        const label = document.createElement('small');
        label.style.position = 'absolute';
        label.style.bottom = '-25px';
        label.style.left = '50%';
        label.style.transform = 'translateX(-50%)';
        label.innerText = alumno.nombre;
        
        barra.appendChild(label);
        grafico.appendChild(barra);
    });
}

// Función de exportación
function imprimir() {
    window.print();
}