let habilidades = [
      { nombre: "JavaScript", nivel: "Basico" },
      { nombre: "HTML", nivel: "Basico" },
      { nombre: "CSS", nivel: "Basico" },
      { nombre: "Node.js", nivel: "Basico" },
      { nombre: "Git", nivel: "Basico" },
      { nombre: "Tailwind", nivel: "Básico" }
    ];

    function mostrarTablaHabilidades() {
      let contenedor = document.getElementById("tabla-container");

      let tabla = `
        <table class="table-auto w-full border-collapse border border-gray-300 text-center bg-gray-500 rounded-xl">
          <thead class="bg-blue-500 text-white">
            <tr>
              <th class="border border-gray-300 px-4 py-2">Habilidad</th>
              <th class="border border-gray-300 px-4 py-2">Nivel de Experiencia</th>
            </tr>
          </thead>
          <tbody>
      `;

      habilidades.forEach(hab => {
        tabla += `
          <tr class="hover:bg-blue-100 transition-colors">
            <td class="border border-gray-300 px-4 py-2 font-medium">${hab.nombre}</td>
            <td class="border border-gray-300 px-4 py-2">${hab.nivel}</td>
          </tr>
        `;
      });
      tabla += `
          </tbody>
        </table>
      `;

      contenedor.innerHTML = tabla;
    }

    mostrarTablaHabilidades();