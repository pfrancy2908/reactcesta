[README.md](https://github.com/user-attachments/files/35652177/README.md)
# ReactCesta

**ReactCesta** es una aplicación web educativa desarrollada para el examen de **Programación de Componentes**. Presenta un catálogo de objetos cotidianos, un carrito de compra y un formulario de contacto. La solución está escrita con React y muestra de forma visible los contenidos solicitados: JSX, componentes funcionales, props, estado, callbacks, formularios, validación, React Router, Bootstrap y servicios Firebase opcionales.

La experiencia busca sentirse humana y clara: el usuario puede explorar una selección de productos, revisar el detalle mediante una ruta con parámetro, agregar artículos a la cesta, modificar cantidades y enviar un mensaje. Si todavía no se completan las credenciales de Firebase, el formulario sigue siendo demostrable porque persiste los datos en `localStorage` y avisa explícitamente que está funcionando en modo local.

## Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
| --- | --- |
| React 19 + Vite | Interfaz y servidor de desarrollo |
| React Router | Rutas `/`, `/carrito`, `/contacto` y `/producto/:productId` |
| Bootstrap 5 | Componentes base, grid responsive, botones y alertas |
| CSS propio | Identidad visual, tarjetas, hero y estados responsive |
| simple-react-validator | Reglas `required`, `email` y `min` en el formulario |
| Firebase 13 | Auth, Firestore y Storage cuando se completan variables de entorno |
| Cordova | Guía de empaquetado web para Android |

## Instalación y ejecución

Se requiere Node.js 20 o superior y npm. Desde la raíz del proyecto:

```bash
npm install
npm run dev
```

La aplicación quedará disponible en la URL que muestre Vite, normalmente `http://localhost:3000`.

Para ejecutar una revisión equivalente a la entrega:

```bash
npm run check
```

El comando `check` ejecuta ESLint y luego genera la carpeta `dist` mediante `vite build`.

## Estructura de carpetas

```text
reactcesta/
├── public/manus-routes.json       # Rutas declaradas para el entorno de Preview
├── src/
│   ├── components/                # Navbar, Footer, tarjetas, carrito, formulario y Auth
│   ├── context/CartContext.jsx    # Estado global y acciones del carrito
│   ├── data/products.js           # Datos de productos y formato de precios
│   ├── pages/                     # Home, carrito, contacto, detalle y 404
│   ├── services/                  # Firebase y persistencia del formulario
│   ├── App.jsx                    # Enrutamiento principal
│   ├── main.jsx                   # Punto de montaje y proveedores
│   └── styles.css                 # Sistema visual responsive
├── .env.example                   # Variables de Firebase sin secretos
├── config.xml                     # Configuración Cordova
├── netlify.toml                   # Build y fallback SPA para Netlify
├── TODO.md                        # Evidencia de requisitos cubiertos
└── package.json                   # Dependencias y scripts
```

## Cómo se demuestran los requisitos

**Ejercicio 1.** `ProductList` es el componente padre: recibe la colección y la recorre con `map()`. `ProductCard` es el componente hijo: recibe cada producto por `props` y notifica el clic con `onAdd(product)`. `CartContext` centraliza el estado del carrito y expone callbacks como `increase`, `decrease`, `remove` y `clear`. El usuario puede ver estos cambios en tiempo real desde la navegación.

**Ejercicio 2.** `ContactForm` es un formulario controlado: cada input se enlaza con `form` mediante `value` y `onChange`. `simple-react-validator` comprueba nombre obligatorio y mínimo de tres caracteres, correo obligatorio con formato válido y mensaje obligatorio con mínimo de diez caracteres. Al enviar, `persistContactForm` llama al servicio de Firestore si Firebase está activo; si no, guarda una demostración en `localStorage`.

**Ejercicio 3.** Bootstrap aporta la grilla responsive, botones, alertas, formularios y navegación. `AuthPanel` muestra registro, inicio y cierre de sesión con Firebase Auth. El formulario admite un archivo de imagen; cuando Storage está activo, se carga en `contactos/` y se guarda su URL en Firestore. La sección siguiente documenta el empaquetado Cordova.

## Activar Firebase

1. Crea un proyecto en Firebase Console.
2. Registra una aplicación web y copia su configuración.
3. Activa **Authentication > Sign-in method > Email/Password**.
4. Crea Firestore Database en modo de prueba para la demostración o define reglas apropiadas antes de producción.
5. Activa Storage y publica las reglas incluidas en `firestore.rules` y `storage.rules`, que limitan escritura y cargas a usuarios autenticados.
6. Copia `.env.example` como `.env.local` y completa los valores:

```bash
cp .env.example .env.local
```

El archivo `.env.local` no debe subirse a GitHub. Al reiniciar Vite, el panel de autenticación pasará a mostrar el flujo Firebase. Cuando Firebase está activo, el formulario exige una sesión iniciada antes de guardar en la colección `contact_messages`; sin credenciales, conserva el modo demostración local. No se incluyen credenciales reales en esta entrega para evitar exponer una cuenta ajena.

Con Firebase CLI autenticado y el proyecto seleccionado, las reglas versionadas se pueden publicar con `firebase deploy --only firestore:rules,storage`.

## Repositorio GitHub de la entrega

El repositorio oficial de esta entrega es [`pfrancy2908/reactcesta`](https://github.com/pfrancy2908/reactcesta). El perfil propietario es [`pfrancy2908`](https://github.com/pfrancy2908). Para sincronizar una copia local nueva, utiliza:

```bash
git init
git add .
git commit -m "feat: entrega ReactCesta"
git branch -M main
git remote add origin https://github.com/pfrancy2908/reactcesta.git
git push -u origin main
```

El enlace que debe cargarse en la plataforma es: `https://github.com/pfrancy2908/reactcesta`.

## Publicar en Netlify

El archivo `netlify.toml` ya define el build y el fallback necesario para React Router. En Netlify selecciona **Add new site > Import an existing project**, conecta GitHub y usa:

```text
Build command: npm run build
Publish directory: dist
```

Si quieres usar Firebase en producción, agrega en **Site configuration > Environment variables** las mismas seis variables `VITE_FIREBASE_*` de `.env.local` y vuelve a desplegar. La configuración de ejemplo no contiene secretos.

## Preparar Android con Cordova

La exportación a APK depende de tener Java, Android Studio, Android SDK, Gradle y Cordova instalados en el equipo. Los siguientes pasos son reproducibles en un entorno Android preparado:

```bash
npm install
npm run build
npm install --global cordova
cordova create mobile cl.reactcesta.app ReactCesta
cd mobile
cordova platform add android
cd ..
rm -rf mobile/www/*
cp -r dist/* mobile/www/
cd mobile
cordova prepare android
cordova requirements
cordova build android
```

El script `./scripts/prepare-cordova.sh mobile` automatiza el build React, copia `dist` y reemplaza `mobile/config.xml` con la configuración Android versionada en la raíz. El APK de depuración se genera normalmente en `mobile/platforms/android/app/build/outputs/apk/debug/app-debug.apk`. Para probarlo en un dispositivo con depuración USB autorizada:

```bash
adb devices
adb install -r platforms/android/app/build/outputs/apk/debug/app-debug.apk
```

En Android Studio también se puede abrir la carpeta `mobile/platforms/android`, esperar la sincronización de Gradle y ejecutar el módulo `app` en un dispositivo o emulador. La app debe consumir rutas relativas y el archivo `config.xml` declara el acceso de navegación requerido.

### APK de producción firmado

Primero crea un almacén de claves fuera del repositorio y protégelo:

```bash
keytool -genkeypair -v \
  -keystore reactcesta-release.keystore \
  -alias reactcesta \
  -keyalg RSA -keysize 2048 -validity 10000
```

Después, en Android Studio utiliza **Build > Generate Signed Bundle / APK > APK**, selecciona el módulo `app`, el almacén y el alias. Como alternativa, con las herramientas Android instaladas:

```bash
zipalign -v -p 4 app-release-unsigned.apk app-release-aligned.apk
apksigner sign --ks reactcesta-release.keystore \
  --out reactcesta-release.apk app-release-aligned.apk
apksigner verify --verbose reactcesta-release.apk
```

Nunca subas el archivo `.keystore`, contraseñas ni variables Firebase al repositorio. Para una entrega académica, conserva el APK firmado y comparte solo el archivo final solicitado por la plataforma.

## Prueba funcional sugerida para el video

Comienza mostrando el catálogo y explica que `ProductList` usa `map()`. Abre un detalle para evidenciar el parámetro de React Router, agrega el producto y cambia su cantidad desde el carrito. Luego entra a Contacto: deja un campo vacío para mostrar una validación, corrígelo y envía el formulario. Finalmente muestra el mensaje que indica si se guardó en Firebase o en modo demostración local. Cierra enseñando la estructura de carpetas, el README y, si corresponde, la instalación del APK.

## Nota académica

La consigna menciona `react-simple-validator`, pero ese paquete no está publicado actualmente en npm. Para mantener una dependencia instalable y equivalente, esta implementación usa `simple-react-validator` y documenta explícitamente la decisión en `TODO.md`. Las reglas y el comportamiento que se evalúan son los mismos: formulario controlado, validación, mensajes de error y bloqueo del envío inválido.
