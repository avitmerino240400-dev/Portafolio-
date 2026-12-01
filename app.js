const API_BASE = "https://portfolio-api-three-black.vercel.app/api/v1";
const ITSON_ID = "240400";

const listaProyectos = document.getElementById("listaProyectos");
const modalDetalle = document.getElementById("modalDetalle");
const detalleTitulo = document.getElementById("detalleTitulo");
const detalleContenido = document.getElementById("detalleContenido");

VANTA.NET({
  el: "#hero",
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  scaleMobile: 1.00,
  color: 0x3b82f6,
  backgroundColor: 0x060912,
  points: 10.00,
  maxDistance: 22.00,
  spacing: 17.00
});

gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-anim", {
  y: 30,
  opacity: 0,
  duration: 0.7,
  stagger: 0.15
});

document.querySelectorAll(".animar-seccion").forEach((seccion) => {
  gsap.from(seccion, {
    y: 35,
    opacity: 0,
    duration: 0.7,
    scrollTrigger: {
      trigger: seccion,
      start: "top 82%"
    }
  });
});

async function cargarProyectosPublicos() {
  try {
    const res = await fetch(`${API_BASE}/publicProjects/${ITSON_ID}`);

    if (!res.ok) {
      throw new Error("Error al obtener proyectos");
    }

    const proyectos = await res.json();
    mostrarProyectos(proyectos);
  } catch (error) {
    listaProyectos.innerHTML = `
      <div class="estado-vacio">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <p>No se pudieron cargar los proyectos en este momento.</p>
      </div>
    `;
  }
}

function mostrarProyectos(proyectos) {
  listaProyectos.innerHTML = "";

  if (!proyectos || proyectos.length === 0) {
    listaProyectos.innerHTML = `
      <div class="estado-vacio">
        <i class="fa-regular fa-folder-open"></i>
        <p>Aún no hay proyectos públicos registrados para este ID.</p>
      </div>
    `;
    return;
  }

  proyectos.forEach((proyecto) => {
    const card = document.createElement("article");
    card.className = "proyecto-card";

    const imagen = proyecto.images && proyecto.images[0]
      ? `<img src="${proyecto.images[0]}" alt="${proyecto.title}" class="proyecto-img">`
      : `<div class="proyecto-sin-img"><i class="fa-solid fa-code"></i></div>`;

    const tags = (proyecto.technologies || [])
      .map((tech) => `<span class="tag">${tech}</span>`)
      .join("");

    const repo = proyecto.repository
      ? `<a href="${proyecto.repository}" target="_blank" class="link-repo"><i class="fa-brands fa-github"></i> Código</a>`
      : "";

    card.innerHTML = `
      ${imagen}
      <div class="proyecto-cuerpo">
        <h3>${proyecto.title}</h3>
        <p class="proyecto-desc">${proyecto.description}</p>
        <div class="tags">${tags}</div>
        <div class="proyecto-acciones">
          <button class="btn btn-borde btn-chico btn-ver">Ver detalles</button>
          ${repo}
        </div>
      </div>
    `;

    card.querySelector(".btn-ver").addEventListener("click", () => abrirDetalle(proyecto));
    listaProyectos.appendChild(card);
  });

  gsap.from(".proyecto-card", {
    y: 25,
    opacity: 0,
    duration: 0.55,
    stagger: 0.12
  });
}

function abrirDetalle(proyecto) {
  detalleTitulo.textContent = proyecto.title;

  const imagen = proyecto.images && proyecto.images[0]
    ? `<img src="${proyecto.images[0]}" alt="${proyecto.title}" class="detalle-img">`
    : "";

  const tags = (proyecto.technologies || [])
    .map((tech) => `<span class="tag">${tech}</span>`)
    .join("");

  const repo = proyecto.repository
    ? `<a href="${proyecto.repository}" target="_blank" class="btn btn-chico" style="margin-top: 1.2rem;"><i class="fa-brands fa-github"></i> Ver en GitHub</a>`
    : "";

  detalleContenido.innerHTML = `
    ${imagen}
    <p class="detalle-desc">${proyecto.description}</p>
    <div class="tags" style="margin-top: 1rem;">${tags}</div>
    ${repo}
  `;

  modalDetalle.classList.remove("oculto");
  gsap.fromTo(
    "#modalDetalle .modal-caja",
    { scale: 0.92, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.25 }
  );
}

document.getElementById("cerrarDetalle").addEventListener("click", () => {
  modalDetalle.classList.add("oculto");
});

modalDetalle.addEventListener("click", (e) => {
  if (e.target === modalDetalle) {
    modalDetalle.classList.add("oculto");
  }
});
const btnMenu = document.getElementById("btnMenu");
const menuLista = document.getElementById("menuLista");

function cerrarMenu() {
  menuLista.classList.add("oculto");
  btnMenu.innerHTML = `<i class="fa-solid fa-bars"></i> Menú`;
}

btnMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  const estaOculto = menuLista.classList.toggle("oculto");

  if (estaOculto) {
    btnMenu.innerHTML = `<i class="fa-solid fa-bars"></i> Menú`;
  } else {
    btnMenu.innerHTML = `<i class="fa-solid fa-xmark"></i> Cerrar`;
    gsap.fromTo(
      menuLista,
      { y: -10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.2 }
    );
  }
});

menuLista.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", cerrarMenu);
});

document.addEventListener("click", (e) => {
  if (!menuLista.contains(e.target) && !btnMenu.contains(e.target)) {
    cerrarMenu();
  }
});

cargarProyectosPublicos();