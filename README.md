# 🎄 Lotería de Navidad 2025 - Comprobador en Tiempo Real

Aplicación web moderna construida con Vue.js 3 y TypeScript para verificar los premios de la Lotería de Navidad española en tiempo real usando la API oficial de Loterías y Apuestas del Estado.

## ✨ Características

- 🎲 **Verificación en tiempo real** - Comprueba múltiples números de lotería simultáneamente
- 🏆 **Premios visuales** - Diseño elegante con diferentes estilos para cada categoría de premio
- 📱 **Responsive** - Diseño adaptado para móviles, tablets y escritorio
- ⚡ **Rápido y moderno** - Construido con Vite para desarrollo ultrarrápido
- 🔒 **TypeScript** - Código type-safe para mayor fiabilidad
- 🎨 **Diseño elegante** - Interfaz moderna con gradientes y animaciones suaves

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+ instalado
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>

# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173` (o el siguiente puerto disponible).

### Compilación para Producción

```bash
# Compilar para producción
npm run build

# Previsualizar la build de producción
npm run preview
```

## 🎯 Uso

1. Introduce tus números de lotería (5 dígitos) en el campo de texto
2. Puedes agregar múltiples números separados por espacios, comas o saltos de línea
3. Haz clic en "Comprobar Números" para verificar los premios
4. Los resultados se mostrarán con códigos de color según el tipo de premio:
   - 🥇 **Dorado** - El Gordo
   - 🥈 **Plateado** - Segundo Premio
   - 🥉 **Bronce** - Tercer Premio
   - 💎 **Turquesa** - Cuarto y Quinto Premio
   - 🌿 **Verde** - Otros premios
   - ⚪ **Gris** - Sin premio

## 🛠️ Tecnologías

- **Vue.js 3** - Framework JavaScript progresivo
- **TypeScript** - Superset tipado de JavaScript
- **Vite** - Build tool de próxima generación
- **API Oficial** - Loterías y Apuestas del Estado

## 📁 Estructura del Proyecto

```
src/
├── components/
│   └── LotteryChecker.vue    # Componente principal de verificación
├── services/
│   └── lotteryApi.ts          # Servicio de API para consultar premios
├── types/
│   └── lottery.ts             # Definiciones de tipos TypeScript
├── App.vue                    # Componente raíz
├── main.ts                    # Punto de entrada
└── style.css                  # Estilos globales
```

## 🌐 API

La aplicación se conecta a la API oficial de Loterías y Apuestas del Estado:

```
https://www.loteriasyapuestas.es/servicios/buscadorSorteos
```

### Ejemplo de consulta:
```
?numero=12345&anyo=2025&sorteo=NAVIDAD
```

## 📅 Información del Sorteo

- **Fecha**: 22 de diciembre de 2025
- **Hora**: 9:00 AM (CET)
- **Sorteo**: Lotería de Navidad

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## ⚠️ Disclaimer

Esta aplicación es un proyecto independiente y no está afiliada oficialmente con Loterías y Apuestas del Estado. Los datos se obtienen de su API pública. Verifica siempre los resultados en las fuentes oficiales.

## 👨‍💻 Desarrollo

Desarrollado con ❤️ usando Vue.js 3 y TypeScript.

---

**Nota**: Los resultados estarán disponibles en tiempo real el día del sorteo (22 de diciembre de 2025).
