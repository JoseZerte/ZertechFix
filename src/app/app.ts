import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Ticket {
  device: string;
  step: number;
  id?: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  // Constantes y Configuración
  waLink = "https://wa.me/34605316876?text=Hola!%20Quisiera%20pedir%20un%20presupuesto.";
  hoveredCard: string | null = null;

  // Estado del Buscador de Tickets
  ticketInput: string = "";
  result: Ticket | null = null;
  notFound: boolean = false;

  // Estado del Formulario de Contacto
  form = { name: "", phone: "", device: "", desc: "" };
  formSent: boolean = false;

  ticketsData: { [key: string]: Ticket } = {
    "ZT-001": { device: "iPhone 13 Pro — Cambio de pantalla rota", step: 3 },
    "ZT-002": { device: "Samsung Galaxy S22 — Sustitución de batería", step: 2 },
    "ZT-003": { device: "HP Pavilion 15 — Limpieza térmica + pasta", step: 0 },
    "ZT-004": { device: "PlayStation 5 — Reparación puerto HDMI", step: 1 },
  };

  repairSteps = [
    { label: "En diagnóstico", iconPath: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" },
    { label: "En reparación", iconPath: "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" },
    { label: "Esperando pieza", iconPath: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
    { label: "Listo para recoger", iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }
  ];

  services = [
    {
      title: "Móviles & Tablets",
      accent: "#00B4E4",
      bg: "rgba(0,180,228,0.1)",
      iconPath: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
      items: ["Cambio de pantalla", "Sustitución de batería", "Puerto de carga", "Microsoldadura en placa", "Cámaras, altavoces, sensores", "Desbloqueo de terminales", "Cambio y actualización de Sistema Operativo" ]
    },
    {
      title: "PCs & Portátiles",
      accent: "#4F8EF7",
      bg: "rgba(79,142,247,0.1)",
      iconPath: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      items: ["Montaje Completo (Gaming, Edición u Oficina)","Limpieza y pasta térmica", "Ampliación RAM / SSD", "Reinstalación de SO", "Problemas de arranque y pantallazos", "Cambio de pantalla", "Recuperación de datos y copias de seguridad"]
    },
    {
      title: "Consolas",
      accent: "#A78BFA",
      bg: "rgba(167,139,250,0.1)",
      iconPath: "M6 12h4m2 0h4M4 8h16a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4a2 2 0 012-2z",
      items: ["PS4/PS5 — sobrecalentamiento", "Puerto HDMI roto", "Lector de discos", "Mandos y joysticks", "Switch — pantalla, batería, Joy-Con Drift, puertos"]
    }
  ];

  handleSearch() {
    const key = this.ticketInput.trim().toUpperCase();
    const targetTicket = this.ticketsData[key];
    if (targetTicket) {
      this.result = { ...targetTicket, id: key };
      this.notFound = false;
    } else {
      this.result = null;
      this.notFound = true;
    }
  }

  //formateador dinámico de whatsapp
  handleSend() {
    if (this.form.name && this.form.phone && this.form.device) {
      this.formSent = true;

      //montador del mensaje
      const mensaje = `¡Hola Zertech Fix! %0A` +
        `He enviado una consulta desde la web:%0A%0A` +
        ` *Nombre:* ${encodeURIComponent(this.form.name)}%0A` +
        ` *Teléfono:* ${encodeURIComponent(this.form.phone)}%0A` +
        ` *Dispositivo:* ${encodeURIComponent(this.form.device)}%0A` +
        ` *Avería:* ${encodeURIComponent(this.form.desc || 'No especificada')}`;

      //URL final con mi numero
      const urlWhatsapp = `https://wa.me/34605316876?text=${mensaje}`;

      // chat en una pestaña nueva con toda la info cargada
      window.open(urlWhatsapp, '_blank');
    }
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  openWhatsApp() {
    window.open(this.waLink, '_blank');
  }
}

export class App {
}
