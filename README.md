# 🎄 Lotería de Navidad 2025 - Comprobador en Tiempo Real

Aplicación web moderna construida con Vue.js 3 y TypeScript para verificar los premios de la Lotería de Navidad española en tiempo real usando la API oficial de Loterías y Apuestas del Estado.

## ✨ Características

- 🎲 **Verificación automática en tiempo real** - Los resultados se actualizan automáticamente al agregar números
- 💰 **Gestión de importes jugados** - Especifica cuánto has jugado por cada número (décimo completo, papeleta, compartido)
- 📊 **Análisis financiero completo** - Visualiza total jugado, total premios y balance (ganancia/pérdida)
- 🏆 **Premios visuales** - Diseño elegante con diferentes estilos para cada categoría de premio
- 🎯 **Botones de importe rápido** - Accesos directos para 3€ (papeleta), 20€ (décimo), 10€ (medio), 5€ (cuarto)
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
## 🎯 Uso

1. **Agregar números**: Introduce el número de lotería (5 dígitos) y el importe jugado
2. **Importes rápidos**: Usa los botones para seleccionar rápidamente:
   - 3€ para papeletas
   - 20€ para décimo completo
   - 10€ para medio décimo
   - 5€ para cuarto de décimo
3. **Comprobación automática**: Los resultados se actualizan automáticamente al agregar números
4. **Gestionar lista**: Agrega múltiples números y elimina los que no necesites
5. **Ver resultados**: Revisa el análisis completo con:
   - Total jugado
   - Total de premios obtenidos
   - Balance (ganancia o pérdida neta)
   - Detalle por número con beneficio individual

### Códigos de Color de Premios:
- 🥇 **Dorado** - El Gordo (400.000€)
- 🥈 **Plateado** - Segundo Premio (125.000€)
- 🥉 **Bronce** - Tercer Premio (50.000€)
- 💎 **Turquesa** - Cuarto y Quinto Premio
- 🌿 **Verde** - Otros premios
- ⚪ **Gris** - Sin premioPremio
   - 💎 **Turquesa** - Cuarto y Quinto Premio
   - 🌿 **Verde** - Otros premios
```
src/
├── components/
│   └── LotteryChecker.vue    # Componente principal de verificación con gestión de importes
├── services/
│   └── lotteryApi.ts          # Servicio de API para consultar premios
├── types/
│   └── lottery.ts             # Definiciones de tipos TypeScript (NumberEntry, PrizeResult, etc.)
├── App.vue                    # Componente raíz con layout principal
├── main.ts                    # Punto de entrada de la aplicación
├── env.d.ts                   # Declaraciones de tipos para módulos Vue
└── style.css                  # Estilos globales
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
