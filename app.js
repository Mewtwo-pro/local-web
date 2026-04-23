import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, push, onValue,update,set  } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const input = document.getElementById("auth-pass");
const toggle = document.getElementById("toggle-pass");
toggle.addEventListener("click", ()=>{
    if (input.type === "password") {
        input.type = "text";
        toggle.textContent = "ocultar";
    }else {
        input.type = "password";
        toggle.textContent = "mostrar";
    }
});
const firebaseConfig = {
  apiKey: "AIzaSyAUj_8piDqnkVQTjmhASXxKJvQ_cqFSlL4",
  authDomain: "dataonline-3504b.firebaseapp.com",
  databaseURL: "https://dataonline-3504b-default-rtdb.firebaseio.com",
  projectId: "dataonline-3504b",
  storageBucket: "dataonline-3504b.firebasestorage.app",
  messagingSenderId: "753344707254",
  appId: "1:753344707254:web:6beeaadcb856daeddf8417",
  measurementId: "G-2LH9440EM3"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);	// 
function escucharDatos(uid) {
    const familiaRef = ref(db, `usuarios/${uid}/familia`);
    
    onValue(familiaRef, (snapshot) => {
        const data = snapshot.val();
        const display = document.getElementById('datos-guardados');
        
        if (data) {
            display.innerHTML = ""; // Limpiar antes de mostrar
            
            // Recorremos el diccionario (tio, prima, etc)
            Object.keys(data).forEach((parentesco) => {
	        const persona = data[parentesco];
                // Crear contenedor
                const container = document.createElement("div");
                container.style.borderBottom = "1px solid #ccc";
                container.style.marginBottom = "10px";
                
                // Crear botón
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "itembtn";
                btn.textContent = parentesco;
		const infoDiv = document.createElement("div");
		infoDiv.className= "currentData";
		infoDiv.style.display="none";
		const clave = persona.clave;
		const view_clave = "*".repeat(clave.length);
		//data :
		const div_nombre = document.createElement("div")
		const btn_nombre = document.createElement("button")
		div_nombre.innerHTML = `
		  <p>nombre : ${persona.nombre}</p>
		`
		const div_apellido = document.createElement("div")
		const btn_apellido = document.createElement("button")
		div_apellido.innerHTML = `
		  <p>apellido : ${persona.apellido}</p>
		`
		const div_link = document.createElement("div")
		const btn_link = document.createElement("button")
		div_link.innerHTML = `
		  <p>link : ${persona.link}</p>
		`
		const div_clave = document.createElement("div")
		const btn_clave = document.createElement("button")
		div_clave.innerHTML = `
		  <p>clave : ${view_clave}</p>
		`
		const div_email = document.createElement("div")
		const btn_email = document.createElement("button")
		div_email.innerHTML = `
		  <p>email : ${persona.email}</p>
		`
		btn.addEventListener("click", ()=>{
		  infoDiv.style.display=(infoDiv.style.display==="none")?"grid":"none";
		});
		btn_email.addEventListener("click", ()=>{
		    navigator.clipboard.writeText(`${persona.email}`)
		});
		btn_nombre.addEventListener("click", ()=>{
		    navigator.clipboard.writeText(`${persona.nombre}`)
		});
		
		btn_apellido.addEventListener("click", ()=>{
		    navigator.clipboard.writeText(`${persona.apellido}`)
		});
		
		btn_link.addEventListener("click", ()=>{
		    navigator.clipboard.writeText(`${persona.link}`)
		});
		
		btn_clave.addEventListener("click", ()=>{
		    navigator.clipboard.writeText(`${persona.clave}`)
		});
		
		
		
		infoDiv.style.gap="10px"
		div_nombre.style.display="grid"
		div_nombre.style.gridTemplateColumns="10fr 30px"
		div_email.style.display="grid"
		div_email.style.gridTemplateColumns="10fr 30px"
		div_clave.style.display="grid"
		div_clave.style.gridTemplateColumns="10fr 30px"
		div_link.style.display="grid"
		div_link.style.gridTemplateColumns="10fr 30px"
		div_apellido.style.display="grid"
		div_apellido.style.gridTemplateColumns="10fr 30px"
		container.appendChild(btn);
		div_nombre.appendChild(btn_nombre);
		infoDiv.appendChild(div_nombre);
	      
		div_apellido.appendChild(btn_apellido);
		infoDiv.appendChild(div_apellido);

		div_link.appendChild(btn_link);
		infoDiv.appendChild(div_link);

		div_clave.appendChild(btn_clave);
		infoDiv.appendChild(div_clave);

		div_email.appendChild(btn_email);
		infoDiv.appendChild(div_email);

		container.appendChild(infoDiv);
		display.appendChild(container);
		
            });
        } else {
            display.innerHTML = "<p>No hay familiares registrados.</p>";
        }
    });
}
// Esto detecta automáticamente si el usuario ya está logueado
onAuthStateChanged(auth, (user) => {
    if (user) {
        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('data-section').classList.remove('hidden');
        escucharDatos(user.uid);
    } else {
        document.getElementById('auth-section').classList.remove('hidden');
        document.getElementById('data-section').classList.add('hidden');
    }
});

// --- 3. BOTÓN LOGIN (ENTRAR) ---
document.getElementById('btn-login').addEventListener('click', async () => {
    const email = document.getElementById('auth-email').value;
    const pass = document.getElementById('auth-pass').value;
    try {
        await signInWithEmailAndPassword(auth, email, pass);
        alert("¡Bienvenido de nuevo!");
    } catch (error) {
        alert("Error: Correo o contraseña incorrectos");
    }
});

// --- 4. BOTÓN REGISTRO ---
document.getElementById('btn-registro').addEventListener('click', async () => {
    const email = document.getElementById('auth-email').value;
    const pass = document.getElementById('auth-pass').value;
    try {
        await createUserWithEmailAndPassword(auth, email, pass);
        alert("Cuenta creada con éxito");
    } catch (error) {
        alert("Error al registrar: " + error.message);
    }
});

// --- 5. CERRAR SESIÓN ---
document.getElementById('btn-logout').addEventListener('click', () => {
    signOut(auth).then(() => {
        // Limpiamos los campos de texto del login
        document.getElementById('auth-email').value = "";
        document.getElementById('auth-pass').value = "";
        
        // También podemos limpiar el div de datos para que no parpadee info vieja al volver
        document.getElementById('datos-guardados').innerHTML = "<p>Cargando datos...</p>";
        
        alert("Sesión cerrada correctamente");
    }).catch((error) => {
        console.error("Error al cerrar sesión:", error);
    });
});

// ... dentro del evento submit de registroForm ...

document.getElementById('registroForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    const tipo = document.getElementById('item-tipo').value.toLowerCase(); // ej: "tio"

    if (user) {
        // Creamos la ruta: usuarios/ID_USUARIO/familia/tio
        const rutaReferencia = ref(db, `usuarios/${user.uid}/familia/${tipo}`);
        
        const nuevosDatos = {
            nombre: document.getElementById('nombre').value,
            apellido: document.getElementById('apellido').value,
            link: document.getElementById('link').value,
            clave : document.getElementById('clave').value,
            email: document.getElementById('email').value  
        };

        // Usamos set para que la clave sea el nombre del "tipo" (tio, prima, etc)
        set(rutaReferencia, nuevosDatos)
        .then(() => {
            alert(`Datos de ${tipo} guardados correctamente`);
            document.getElementById('registroForm').reset();
        });
    }
});
