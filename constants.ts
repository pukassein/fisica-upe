import React from 'react';
// FIX: Import the `Noticia` type, which is needed for the new `noticias` constant.
import { Unidad, Recurso, Actividad, Evaluacion, Noticia } from './types';

// FIX: Converted all JSX to React.createElement to be valid in a .ts file.
const unidad1Content = React.createElement('div', { className: "space-y-8 text-gray-800 leading-relaxed" },
    React.createElement('section', null,
      React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Introducción'),
      React.createElement('p', null, 'Medir consiste en comparar una magnitud desconocida con una unidad de referencia del mismo tipo. En física, las mediciones permiten describir, analizar y predecir fenómenos naturales de forma cuantitativa. Para obtener resultados confiables, es esencial conocer las unidades, los instrumentos, los errores y la forma de expresar correctamente los datos.')
    ),
    React.createElement('section', null,
      React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Sistemas de Unidades'),
      React.createElement('div', { className: "overflow-x-auto rounded-lg border" },
        React.createElement('table', { className: "w-full min-w-max text-sm text-left bg-white" },
          React.createElement('thead', { className: "bg-gray-100 border-b" },
            React.createElement('tr', null,
              React.createElement('th', { className: "p-3 font-semibold" }, 'Magnitud'),
              React.createElement('th', { className: "p-3 font-semibold" }, 'Símbolo'),
              React.createElement('th', { className: "p-3 font-semibold" }, 'Unidad SI'),
              React.createElement('th', { className: "p-3 font-semibold" }, 'Símbolo')
            )
          ),
          React.createElement('tbody', null,
            React.createElement('tr', { className: "border-b" },
              React.createElement('td', { className: "p-3" }, 'Longitud'), React.createElement('td', { className: "p-3" }, React.createElement('i', null, 'l')), React.createElement('td', { className: "p-3" }, 'metro'), React.createElement('td', { className: "p-3" }, 'm')
            ),
            React.createElement('tr', { className: "border-b" },
              React.createElement('td', { className: "p-3" }, 'Masa'), React.createElement('td', { className: "p-3" }, React.createElement('i', null, 'm')), React.createElement('td', { className: "p-3" }, 'kilogramo'), React.createElement('td', { className: "p-3" }, 'kg')
            ),
            React.createElement('tr', { className: "border-b" },
              React.createElement('td', { className: "p-3" }, 'Tiempo'), React.createElement('td', { className: "p-3" }, React.createElement('i', null, 't')), React.createElement('td', { className: "p-3" }, 'segundo'), React.createElement('td', { className: "p-3" }, 's')
            ),
            React.createElement('tr', { className: "border-b" },
              React.createElement('td', { className: "p-3" }, 'Corriente eléctrica'), React.createElement('td', { className: "p-3" }, React.createElement('i', null, 'I')), React.createElement('td', { className: "p-3" }, 'ampere'), React.createElement('td', { className: "p-3" }, 'A')
            ),
            React.createElement('tr', { className: "border-b" },
              React.createElement('td', { className: "p-3" }, 'Temperatura'), React.createElement('td', { className: "p-3" }, React.createElement('i', null, 'T')), React.createElement('td', { className: "p-3" }, 'kelvin'), React.createElement('td', { className: "p-3" }, 'K')
            ),
            React.createElement('tr', { className: "border-b" },
              React.createElement('td', { className: "p-3" }, 'Cantidad de sustancia'), React.createElement('td', { className: "p-3" }, React.createElement('i', null, 'n')), React.createElement('td', { className: "p-3" }, 'mol'), React.createElement('td', { className: "p-3" }, 'mol')
            ),
            React.createElement('tr', null,
              React.createElement('td', { className: "p-3" }, 'Intensidad luminosa'), React.createElement('td', { className: "p-3" }, React.createElement('i', null, 'I', React.createElement('sub', null, 'v'))), React.createElement('td', { className: "p-3" }, 'candela'), React.createElement('td', { className: "p-3" }, 'cd')
            )
          )
        )
      ),
      React.createElement('div', { className: "mt-4" },
        React.createElement('h4', { className: "font-semibold text-gray-700" }, 'Otros sistemas:'),
        React.createElement('ul', { className: "list-disc list-inside mt-2 space-y-1" },
          React.createElement('li', null, React.createElement('strong', null, 'Sistema inglés:'), ' pulgada (in), libra (lb), segundo (s).'),
          React.createElement('li', null, React.createElement('strong', null, 'CGS:'), ' centímetro (cm), gramo (g), segundo (s).')
        )
      )
    ),
    React.createElement('section', null,
      React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Conversión de Unidades'),
      React.createElement('h4', { className: "font-semibold text-gray-700" }, 'Prefijos del Sistema Internacional'),
      /* Table for prefixes */
      React.createElement('p', { className: "mt-4" }, React.createElement('strong', null, 'Ejemplo:'), ' ', React.createElement('code', { className: "bg-gray-200 p-1 rounded" }, '5.2 km = 5.2 × 10', React.createElement('sup', null, '3'), ' m = 5200 m')),
      React.createElement('h4', { className: "font-semibold text-gray-700 mt-4" }, 'Factores de conversión'),
      React.createElement('p', null, React.createElement('code', { className: "bg-gray-200 p-1 rounded" }, '1 in = 2.54 cm, 1 ft = 0.3048 m, 1 lb = 0.4536 kg'))
    ),
    React.createElement('section', null,
      React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Tipos de Magnitudes'),
      React.createElement('ul', { className: "list-disc list-inside space-y-2" },
        React.createElement('li', null, React.createElement('strong', null, 'Escalares:'), ' Se definen solo por su valor y unidad. ', React.createElement('br', null), React.createElement('span', { className: "pl-4 text-sm text-gray-600" }, 'Ejemplo: masa = 2 kg, temperatura = 25 °C.')),
        React.createElement('li', null, React.createElement('strong', null, 'Vectoriales:'), ' Requieren valor, dirección y sentido. ', React.createElement('br', null), React.createElement('span', { className: "pl-4 text-sm text-gray-600" }, 'Ejemplo: velocidad = 5 m/s hacia el este.'))
      )
    ),
    React.createElement('section', null,
      React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Errores en las Mediciones'),
      React.createElement('ul', { className: "space-y-2 font-mono" },
        React.createElement('li', null, 'Error absoluto: E', React.createElement('sub', null, 'a'), ' = |x', React.createElement('sub', null, 'medido'), ' − x', React.createElement('sub', null, 'real'), '|'),
        React.createElement('li', null, 'Error relativo: E', React.createElement('sub', null, 'r'), ' = E', React.createElement('sub', null, 'a'), ' / x', React.createElement('sub', null, 'real')),
        React.createElement('li', null, 'Porcentaje de error: E', React.createElement('sub', null, '%'), ' = E', React.createElement('sub', null, 'r'), ' × 100')
      ),
      React.createElement('h4', { className: "font-semibold text-gray-700 mt-4" }, 'Promedio y desviación estándar (para varias mediciones):'),
      React.createElement('ul', { className: "space-y-2 font-mono mt-2" },
        React.createElement('li', null, 'x̄ = (∑xᵢ) / n'),
        React.createElement('li', null, 'σ = √[∑(xᵢ - x̄)² / (n - 1)]')
      )
    ),
    React.createElement('section', null,
      React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Cifras Significativas y Redondeo'),
      React.createElement('ul', { className: "list-disc list-inside space-y-1" },
        React.createElement('li', null, 'Todos los dígitos distintos de cero son significativos.'),
        React.createElement('li', null, 'Ceros entre números distintos de cero son significativos.'),
        React.createElement('li', null, 'Ceros al final de un número solo son significativos si hay un punto decimal.'),
        React.createElement('li', null, 'El resultado de una multiplicación o división debe tener el mismo número de cifras significativas que el dato con menos cifras significativas.')
      ),
      React.createElement('p', { className: "mt-2" }, React.createElement('strong', null, 'Ejemplo:'), ' ', React.createElement('code', { className: "bg-gray-200 p-1 rounded" }, '(2.34) * (1.2) = 2.8'), ' (2 cifras significativas)')
    ),
    React.createElement('section', null,
      React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Instrumentos de Medición y Precisión'),
      /* Table for instruments */
      React.createElement('div', { className: "overflow-x-auto rounded-lg border mt-2" },
        React.createElement('table', { className: "w-full text-sm text-left bg-white" },
          React.createElement('thead', { className: "bg-gray-100" }, React.createElement('tr', null, React.createElement('th', { className: "p-3 font-semibold" }, 'Instrumento'), React.createElement('th', { className: "p-3 font-semibold" }, 'Magnitud'), React.createElement('th', { className: "p-3 font-semibold" }, 'Precisión típica'))),
          React.createElement('tbody', null,
            React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Regla'), React.createElement('td', { className: "p-3" }, 'Longitud'), React.createElement('td', { className: "p-3" }, '± 0.5 mm')),
            React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Vernier o calibre'), React.createElement('td', { className: "p-3" }, 'Longitud'), React.createElement('td', { className: "p-3" }, '± 0.02 mm')),
            React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Balanza digital'), React.createElement('td', { className: "p-3" }, 'Masa'), React.createElement('td', { className: "p-3" }, '± 0.001 g')),
            React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Cronómetro'), React.createElement('td', { className: "p-3" }, 'Tiempo'), React.createElement('td', { className: "p-3" }, '± 0.01 s'))
          )
        )
      ),
      React.createElement('p', { className: "mt-4" }, React.createElement('strong', null, 'Lectura correcta:'), ' colocar el ojo en línea con la escala. Evitar error de paralaje.')
    ),
    React.createElement('section', null,
      React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Buenas Prácticas'),
      React.createElement('ul', { className: "list-disc list-inside space-y-2" },
        React.createElement('li', null, 'Registrar siempre unidad y fecha de la medición.'),
        React.createElement('li', null, 'Repetir varias mediciones para obtener el promedio.'),
        React.createElement('li', null, 'Expresar el resultado como: ', React.createElement('code', { className: "bg-gray-200 p-1 rounded" }, 'x = x̄ ± Eₐ'), React.createElement('br', null), 'Ejemplo: ', React.createElement('code', { className: "bg-gray-200 p-1 rounded" }, 'L = (10.25 ± 0.02) cm')),
        React.createElement('li', null, 'Usar notación científica para números muy grandes o pequeños:', React.createElement('br', null), React.createElement('code', { className: "bg-gray-200 p-1 rounded" }, '0.00045 = 4.5 × 10⁻⁴'))
      )
    )
  );

const unidad2Content = React.createElement('div', { className: "space-y-8 text-gray-800 leading-relaxed" },
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Introducción'),
        React.createElement('p', null, 'En física, muchas magnitudes no solo tienen un valor numérico (módulo), sino también dirección y sentido. Estas se llaman magnitudes vectoriales y se representan mediante flechas. Los vectores permiten describir correctamente fenómenos como el movimiento, las fuerzas o la velocidad.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Conceptos Básicos'),
        React.createElement('p', {className: 'mb-2'}, 'Vector: segmento dirigido que posee:'),
        React.createElement('ul', { className: 'list-disc list-inside ml-4 space-y-1' },
            React.createElement('li', null, React.createElement('strong', null, 'Módulo (|A|):'), ' el tamaño o longitud del vector.'),
            React.createElement('li', null, React.createElement('strong', null, 'Dirección:'), ' la línea de acción.'),
            React.createElement('li', null, React.createElement('strong', null, 'Sentido:'), ' hacia dónde apunta en esa dirección.')
        ),
        React.createElement('p', {className: 'mt-4'}, React.createElement('strong', null, 'Ejemplos de magnitudes vectoriales:'), ' desplazamiento, velocidad, aceleración, fuerza.'),
        React.createElement('p', {className: 'mt-2'}, React.createElement('strong', null, 'Ejemplos de magnitudes escalares:'), ' masa, tiempo, temperatura, energía.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Representación de un Vector'),
        React.createElement('p', {className: 'mb-2'}, 'Un vector A⃗ puede representarse como:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'A⃗ = Aₓî + Aᵧĵ + A₂k̂'),
        React.createElement('p', {className: 'mb-2 mt-4'}, 'donde î, ĵ, k̂ son los vectores unitarios en los ejes x, y, z.'),
        React.createElement('p', {className: 'mb-2 mt-4'}, 'Módulo del vector:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, '|A⃗| = √(Aₓ² + Aᵧ² + A₂²)'),
        React.createElement('p', {className: 'mb-2 mt-4'}, 'Ángulo de inclinación (en 2D):'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'tanθ = Aᵧ / Aₓ')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Operaciones con Vectores'),
        React.createElement('h4', { className: 'text-xl font-semibold font-serif text-brand-dark mb-2' }, '1. Suma y Resta de Vectores'),
        React.createElement('ul', { className: 'list-disc list-inside ml-4 space-y-2' },
            React.createElement('li', null, React.createElement('strong', null, 'Método gráfico:'), ' se aplica la regla del triángulo o del paralelogramo.'),
            React.createElement('li', null, React.createElement('strong', null, 'Método analítico (por componentes):'), 
                React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, 'R⃗ = A⃗ + B⃗ = (Aₓ + Bₓ)î + (Aᵧ + Bᵧ)ĵ'),
                React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, 'R⃗ = A⃗ - B⃗ = (Aₓ - Bₓ)î + (Aᵧ - Bᵧ)ĵ')
            )
        ),
        React.createElement('p', {className: 'mt-4'}, 'Módulo resultante:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, '|R⃗| = √(Rₓ² + Rᵧ²)'),
        React.createElement('h4', { className: 'text-xl font-semibold font-serif text-brand-dark mb-2 mt-6' }, '2. Multiplicación de un Vector por un Escalar'),
        React.createElement('p', {className: 'mb-2'}, 'Multiplicar un vector por un número (escalar) cambia su módulo, pero no su dirección (solo su sentido si el número es negativo).'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, 'k A⃗ = (k Aₓ)î + (k Aᵧ)ĵ'),
        React.createElement('p', {className: 'mt-2'}, React.createElement('strong', null, 'Ejemplo:'), ' Si A⃗ = (3, 4) y k = 2, entonces 2A⃗ = (6, 8).'),
        React.createElement('h4', { className: 'text-xl font-semibold font-serif text-brand-dark mb-2 mt-6' }, '3. Producto Escalar (Punto)'),
        React.createElement('p', {className: 'mb-2'}, 'Resultado: un escalar.'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, 'A⃗ ⋅ B⃗ = |A⃗||B⃗| cosθ = AₓBₓ + AᵧBᵧ + A₂B₂'),
        React.createElement('p', {className: 'mt-2'}, 'Se usa para encontrar:'),
        React.createElement('ul', { className: 'list-disc list-inside ml-4 space-y-1' },
            React.createElement('li', null, 'el ángulo entre dos vectores: ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm' }, 'cosθ = (A⃗ ⋅ B⃗) / (|A⃗||B⃗|)')),
            React.createElement('li', null, 'el trabajo de una fuerza: ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm' }, 'W = F⃗ ⋅ d⃗'))
        ),
        React.createElement('h4', { className: 'text-xl font-semibold font-serif text-brand-dark mb-2 mt-6' }, '4. Producto Vectorial (Cruz)'),
        React.createElement('p', {className: 'mb-2'}, 'Resultado: otro vector perpendicular a los dos originales.'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, 'A⃗ × B⃗ = |A⃗||B⃗| sinθ n̂'),
        React.createElement('p', {className: 'mt-2'}, 'donde n̂ es un vector unitario perpendicular al plano que forman A⃗ y B⃗.'),
        React.createElement('p', {className: 'mt-4'}, 'En componentes:'),
        React.createElement('div', { className: 'font-mono bg-gray-100 p-3 rounded my-2 overflow-x-auto' },
            React.createElement('pre', { className: 'text-sm' }, 
`A⃗ × B⃗ = | î    ĵ    k̂  |
         | Aₓ   Aᵧ   A₂ |
         | Bₓ   Bᵧ   B₂ |`
            )
        ),
        React.createElement('p', {className: 'mt-2'}, 'El módulo representa el área del paralelogramo formado por los vectores.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Propiedades Importantes'),
        React.createElement('ul', { className: 'list-disc list-inside space-y-2 font-mono' },
            React.createElement('li', null, 'A⃗ + B⃗ = B⃗ + A⃗ (conmutativa)'),
            React.createElement('li', null, 'A⃗ + (B⃗ + C⃗) = (A⃗ + B⃗) + C⃗ (asociativa)'),
            React.createElement('li', null, 'k(A⃗ + B⃗) = kA⃗ + kB⃗ (distributiva)'),
            React.createElement('li', null, 'A⃗ ⋅ B⃗ = B⃗ ⋅ A⃗'),
            React.createElement('li', null, 'A⃗ × B⃗ = -(B⃗ × A⃗)')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Aplicaciones Comunes en Física'),
        React.createElement('h4', { className: 'text-lg font-semibold text-gray-700' }, 'Descomposición de fuerzas:'),
        React.createElement('p', {className: 'my-2'}, 'Si una fuerza F⃗ forma un ángulo θ con el eje x:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, 'Fₓ = F cosθ, Fᵧ = F sinθ'),
        React.createElement('h4', { className: 'text-lg font-semibold text-gray-700 mt-4' }, 'Movimiento en 2D:'),
        React.createElement('p', {className: 'my-2'}, 'Desplazamiento, velocidad y aceleración se expresan como vectores. El análisis se hace separando componentes en los ejes.'),
        React.createElement('h4', { className: 'text-lg font-semibold text-gray-700 mt-4' }, 'Equilibrio de fuerzas:'),
        React.createElement('p', {className: 'my-2'}, 'Un cuerpo está en equilibrio si:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, '∑F⃗ = 0')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Errores Frecuentes'),
        React.createElement('ul', { className: 'list-disc list-inside space-y-1' },
            React.createElement('li', null, 'Usar grados en lugar de radianes en cálculos trigonométricos.'),
            React.createElement('li', null, 'Olvidar el signo (sentido) de las componentes.'),
            React.createElement('li', null, 'No expresar correctamente el vector resultante con dirección y módulo.')
        )
    )
);

const unidad3Content = React.createElement('div', { className: "space-y-8 text-gray-800 leading-relaxed" },
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Introducción'),
        React.createElement('p', null, 'La cinemática es la parte de la física que describe el movimiento de los cuerpos sin considerar las causas que lo producen. Estudia cómo cambian con el tiempo la posición, la velocidad y la aceleración de un objeto.'),
        React.createElement('p', { className: 'mt-2' }, 'Las variables fundamentales son:'),
        React.createElement('ul', { className: 'list-disc list-inside ml-4' },
            React.createElement('li', null, 'Posición (x)'),
            React.createElement('li', null, 'Desplazamiento (Δx)'),
            React.createElement('li', null, 'Velocidad (v)'),
            React.createElement('li', null, 'Aceleración (a)'),
            React.createElement('li', null, 'Tiempo (t)')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Conceptos Fundamentales'),
        React.createElement('ul', { className: 'space-y-3' },
            React.createElement('li', null, React.createElement('strong', null, 'Posición:'), ' ubicación de un cuerpo respecto a un punto de referencia.'),
            React.createElement('li', null, React.createElement('strong', null, 'Desplazamiento:'), ' cambio de posición. ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, 'Δx = x', React.createElement('sub', null, 'f'), ' - x', React.createElement('sub', null, 'i'))),
            React.createElement('li', null, React.createElement('strong', null, 'Distancia:'), ' longitud total recorrida (no tiene dirección).'),
            React.createElement('li', null, React.createElement('strong', null, 'Velocidad media:'), ' ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, 'v', React.createElement('sub', null, 'm'), ' = Δx / Δt')),
            React.createElement('li', null, React.createElement('strong', null, 'Velocidad instantánea:'), ' valor de la velocidad en un instante específico.'),
            React.createElement('li', null, React.createElement('strong', null, 'Aceleración media:'), ' ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, 'a', React.createElement('sub', null, 'm'), ' = Δv / Δt')),
            React.createElement('li', null, React.createElement('strong', null, 'Aceleración constante:'), ' cuando la aceleración no cambia con el tiempo.')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Movimiento Rectilíneo Uniforme (MRU)'),
        React.createElement('ul', { className: 'list-disc list-inside space-y-1' },
            React.createElement('li', null, 'La velocidad es constante.'),
            React.createElement('li', null, 'La aceleración es cero.'),
            React.createElement('li', null, 'La gráfica posición-tiempo es una línea recta.')
        ),
        React.createElement('h4', { className: 'font-semibold text-gray-700 mt-4 mb-2' }, 'Ecuaciones básicas:'),
        React.createElement('div', { className: 'font-mono bg-gray-100 p-3 rounded my-2' },
            React.createElement('p', null, 'x = x₀ + vt'),
            React.createElement('p', null, 'v = constante'),
        ),
        React.createElement('h4', { className: 'font-semibold text-gray-700 mt-4 mb-2' }, 'Gráficas:'),
        React.createElement('ul', { className: 'list-disc list-inside ml-4' },
            React.createElement('li', null, 'x vs t: recta con pendiente v.'),
            React.createElement('li', null, 'v vs t: línea horizontal.')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Movimiento Rectilíneo Uniformemente Acelerado (MRUA)'),
        React.createElement('ul', { className: 'list-disc list-inside space-y-1' },
            React.createElement('li', null, 'La aceleración es constante.'),
            React.createElement('li', null, 'La velocidad varía linealmente con el tiempo.')
        ),
        React.createElement('h4', { className: 'font-semibold text-gray-700 mt-4 mb-2' }, 'Ecuaciones principales:'),
        React.createElement('div', { className: 'font-mono bg-gray-100 p-3 rounded my-2 space-y-2' },
            React.createElement('p', null, 'v = v₀ + at'),
            React.createElement('p', null, 'x = x₀ + v₀t + ½at²'),
            React.createElement('p', null, 'v² = v₀² + 2a(x - x₀)'),
            React.createElement('p', null, 'Δx = ((v + v₀)/2)t')
        ),
        React.createElement('h4', { className: 'font-semibold text-gray-700 mt-4 mb-2' }, 'Gráficas:'),
        React.createElement('ul', { className: 'list-disc list-inside ml-4' },
            React.createElement('li', null, 'v vs t: recta con pendiente a.'),
            React.createElement('li', null, 'x vs t: parábola.')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Movimiento de Proyectiles'),
        React.createElement('p', { className: 'mb-2' }, 'Un proyectil es un objeto lanzado con una velocidad inicial que se mueve bajo la influencia de la gravedad.'),
        React.createElement('h4', { className: 'font-semibold text-gray-700 mt-4 mb-2' }, 'Ecuaciones de las componentes:'),
        React.createElement('div', { className: 'font-mono bg-gray-100 p-3 rounded my-2 space-y-2' },
            React.createElement('p', null, 'vₓ = v₀ cosθ'),
            React.createElement('p', null, 'vᵧ = v₀ sinθ - gt'),
            React.createElement('p', null, 'x = (v₀ cosθ)t'),
            React.createElement('p', null, 'y = (v₀ sinθ)t - ½gt²')
        ),
        React.createElement('ul', { className: 'font-mono space-y-2 mt-4' },
            React.createElement('li', null, 'Altura máxima: hₘₐₓ = (v₀² sin²θ) / 2g'),
            React.createElement('li', null, 'Alcance horizontal: R = (v₀² sin(2θ)) / g'),
            React.createElement('li', null, 'Tiempo de vuelo: t = (2v₀ sinθ) / g')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Movimiento Circular Uniforme'),
        React.createElement('p', { className: 'mb-2' }, 'El cuerpo se mueve con velocidad constante en módulo pero cambiando de dirección.'),
        React.createElement('ul', { className: 'space-y-3 font-mono mt-4' },
            React.createElement('li', null, 'Velocidad angular: ω = Δθ / Δt'),
            React.createElement('li', null, 'Relación lineal y angular: v = ωr'),
            React.createElement('li', null, 'Aceleración centrípeta: a꜀ = v²/r = ω²r')
        ),
        React.createElement('p', { className: 'mt-2' }, 'La aceleración centrípeta siempre apunta hacia el centro de la trayectoria circular.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Análisis Gráfico'),
        React.createElement('div', { className: "overflow-x-auto rounded-lg border" },
            React.createElement('table', { className: "w-full text-sm text-left bg-white" },
                React.createElement('thead', { className: "bg-gray-100" }, React.createElement('tr', null, React.createElement('th', { className: "p-3 font-semibold" }, 'Gráfica'), React.createElement('th', { className: "p-3 font-semibold" }, 'Pendiente'), React.createElement('th', { className: "p-3 font-semibold" }, 'Área bajo la curva'))),
                React.createElement('tbody', null,
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'x vs t'), React.createElement('td', { className: "p-3" }, 'velocidad'), React.createElement('td', { className: "p-3" }, '—')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'v vs t'), React.createElement('td', { className: "p-3" }, 'aceleración'), React.createElement('td', { className: "p-3" }, 'desplazamiento')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'a vs t'), React.createElement('td', { className: "p-3" }, '—'), React.createElement('td', { className: "p-3" }, 'cambio de velocidad'))
                )
            )
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Errores Comunes'),
        React.createElement('ul', { className: 'list-disc list-inside space-y-1' },
            React.createElement('li', null, 'Usar grados en lugar de radianes en fórmulas con seno o coseno.'),
            React.createElement('li', null, 'Olvidar el signo de la aceleración (por ejemplo, g = -9.8 m/s²).'),
            React.createElement('li', null, 'No separar las componentes x e y en movimientos en dos dimensiones.'),
            React.createElement('li', null, 'Confundir velocidad media con velocidad instantánea.')
        )
    )
);

const unidad4Content = React.createElement('div', { className: "space-y-8 text-gray-800 leading-relaxed" },
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Introducción'),
        React.createElement('p', null, 'La dinámica estudia las causas del movimiento, es decir, las fuerzas que actúan sobre los cuerpos. Mientras la cinemática describe cómo se mueven los objetos, la dinámica explica por qué se mueven. Su base son las Leyes de Newton, que relacionan la fuerza con la masa y la aceleración.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Conceptos Fundamentales'),
        React.createElement('ul', { className: 'space-y-3' },
            React.createElement('li', null, React.createElement('strong', null, 'Fuerza (F⃗):'), ' Es toda acción capaz de modificar el estado de movimiento o reposo de un cuerpo. Se mide en newtons (N), donde: ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, '1 N = 1 kg·m/s²')),
            React.createElement('li', null, React.createElement('strong', null, 'Masa (m):'), ' Cantidad de materia de un cuerpo; también mide su inercia, es decir, la resistencia a cambiar su estado de movimiento.'),
            React.createElement('li', null, React.createElement('strong', null, 'Peso (P):'), ' Fuerza con que la Tierra atrae a un cuerpo: ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, 'P = mg'), ', donde g = 9.8 m/s².')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Primera Ley de Newton – Ley de la Inercia'),
        React.createElement('p', {className: 'mb-2'}, 'Un cuerpo permanece en reposo o en movimiento rectilíneo uniforme si no actúa sobre él una fuerza neta externa.'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, '∑F⃗ = 0 ⟹ a = 0'),
        React.createElement('h4', { className: 'font-semibold text-gray-700 mt-4 mb-2' }, 'Ejemplos:'),
        React.createElement('ul', { className: 'list-disc list-inside ml-4' },
            React.createElement('li', null, 'Un libro sobre una mesa está en equilibrio.'),
            React.createElement('li', null, 'Un objeto en el espacio se mueve indefinidamente si no hay resistencia.')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Segunda Ley de Newton – Relación Fuerza-Aceleración'),
        React.createElement('p', {className: 'mb-2'}, 'La aceleración de un cuerpo es directamente proporcional a la fuerza neta que actúa sobre él e inversamente proporcional a su masa.'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, '∑F⃗ = ma⃗'),
        React.createElement('p', {className: 'mt-4'}, 'En componentes:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, '∑Fₓ = maₓ, ∑Fᵧ = maᵧ'),
        React.createElement('p', {className: 'mt-2'}, 'Esta ley es la base para resolver la mayoría de los problemas de dinámica.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Tercera Ley de Newton – Acción y Reacción'),
        React.createElement('p', {className: 'mb-2'}, 'Si un cuerpo A ejerce una fuerza sobre un cuerpo B, entonces B ejerce una fuerza igual y opuesta sobre A.'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'F⃗', React.createElement('sub', null, 'AB'), ' = -F⃗', React.createElement('sub', null, 'BA')),
        React.createElement('h4', { className: 'font-semibold text-gray-700 mt-4 mb-2' }, 'Ejemplo:'),
        React.createElement('p', null, 'Cuando una persona empuja una pared, la pared empuja con igual fuerza en sentido contrario.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Fuerzas Comunes'),
        React.createElement('ul', { className: 'space-y-3' },
            React.createElement('li', null, React.createElement('strong', null, 'Peso:'), ' ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, 'P = mg'), ' (siempre hacia abajo).'),
            React.createElement('li', null, React.createElement('strong', null, 'Normal (N):'), ' fuerza de reacción perpendicular a una superficie.'),
            React.createElement('li', null, React.createElement('strong', null, 'Tensión (T):'), ' fuerza transmitida por un cable o cuerda.'),
            React.createElement('li', null, React.createElement('strong', null, 'Fricción (f):'), ' resistencia al movimiento entre superficies en contacto.',
                React.createElement('ul', { className: 'list-disc list-inside ml-6 mt-1 space-y-1' },
                    React.createElement('li', null, 'Fricción estática: ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, 'f', React.createElement('sub', null, 's'), ' ≤ μ', React.createElement('sub', null, 's'), 'N')),
                    React.createElement('li', null, 'Fricción cinética: ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, 'f', React.createElement('sub', null, 'k'), ' = μ', React.createElement('sub', null, 'k'), 'N'))
                )
            ),
            React.createElement('li', null, React.createElement('strong', null, 'Fuerza de resorte:'), ' ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, 'F = -kx'), ' (Ley de Hooke), donde k es la constante elástica y x la deformación.')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Diagramas de Cuerpo Libre'),
        React.createElement('p', {className: 'mb-2'}, 'Representan todas las fuerzas que actúan sobre un objeto. Son esenciales para aplicar correctamente las leyes de Newton.'),
        React.createElement('h4', { className: 'font-semibold text-gray-700 mt-4 mb-2' }, 'Pasos:'),
        React.createElement('ol', { className: 'list-decimal list-inside ml-4 space-y-1' },
            React.createElement('li', null, 'Dibujar el cuerpo aislado.'),
            React.createElement('li', null, 'Indicar todas las fuerzas con dirección y sentido.'),
            React.createElement('li', null, 'Elegir ejes coordenados.'),
            React.createElement('li', null, 'Aplicar ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, '∑F⃗ = ma⃗'), ' en cada eje.')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Planos Inclinados'),
        React.createElement('p', {className: 'mb-2'}, 'Cuando un cuerpo está sobre un plano con ángulo θ:'),
        React.createElement('div', { className: 'font-mono bg-gray-100 p-4 rounded space-y-2' },
            React.createElement('p', null, 'Componentes del peso: Pₓ = mg sinθ, Pᵧ = mg cosθ'),
            React.createElement('p', null, 'Normal: N = mg cosθ'),
            React.createElement('p', null, 'Fuerza de fricción: f = μN = μmg cosθ'),
            React.createElement('p', null, 'Aceleración (sin fricción): a = g sinθ')
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Fuerzas en Movimiento Circular'),
        React.createElement('p', {className: 'mb-2'}, 'Para mantener un cuerpo en movimiento circular uniforme, debe existir una fuerza centrípeta que apunta hacia el centro:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'F', React.createElement('sub', null, 'c'), ' = mv²/r = mω²r'),
        React.createElement('p', {className: 'mt-2'}, 'Si no hay fuerza centrípeta suficiente, el cuerpo saldrá de la trayectoria circular.')
    ),
     React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Unidades'),
        React.createElement('div', { className: "overflow-x-auto rounded-lg border" },
            React.createElement('table', { className: "w-full text-sm text-left bg-white" },
                React.createElement('thead', { className: "bg-gray-100" }, React.createElement('tr', null, React.createElement('th', { className: "p-3 font-semibold" }, 'Magnitud'), React.createElement('th', { className: "p-3 font-semibold" }, 'Unidad SI'), React.createElement('th', { className: "p-3 font-semibold" }, 'Símbolo'))),
                React.createElement('tbody', null,
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Fuerza'), React.createElement('td', { className: "p-3" }, 'newton'), React.createElement('td', { className: "p-3" }, 'N')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Masa'), React.createElement('td', { className: "p-3" }, 'kilogramo'), React.createElement('td', { className: "p-3" }, 'kg')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Aceleración'), React.createElement('td', { className: "p-3" }, 'metro por segundo cuadrado'), React.createElement('td', { className: "p-3" }, 'm/s²')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Coeficiente de fricción'), React.createElement('td', { className: "p-3" }, 'adimensional'), React.createElement('td', { className: "p-3" }, '—'))
                )
            )
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Errores Frecuentes'),
        React.createElement('ul', { className: 'list-disc list-inside space-y-1' },
            React.createElement('li', null, 'Olvidar descomponer fuerzas en ejes perpendiculares.'),
            React.createElement('li', null, 'Confundir peso con masa.'),
            React.createElement('li', null, 'No representar correctamente las direcciones de las fuerzas en el diagrama.'),
            React.createElement('li', null, 'Usar el signo incorrecto para la aceleración o la fricción.'),
            React.createElement('li', null, 'No diferenciar entre fricción estática y cinética.')
        )
    )
);

const unidad5Content = React.createElement('div', { className: "space-y-8 text-gray-800 leading-relaxed" },
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Introducción'),
        React.createElement('p', {className: 'mb-2'}, 'Esta unidad estudia la relación entre las fuerzas y los cambios de energía que producen en los cuerpos.'),
        React.createElement('p', {className: 'mb-2'}, 'A través del concepto de trabajo, se establece cómo una fuerza puede transferir energía a un objeto.'),
        React.createElement('p', null, 'El principio de conservación de la energía permite analizar sistemas físicos sin necesidad de conocer todos los detalles del movimiento.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Conceptos Fundamentales'),
        React.createElement('h4', { className: 'text-xl font-semibold font-serif text-brand-dark mb-2' }, 'Trabajo (W)'),
        React.createElement('p', {className: 'mb-2'}, 'El trabajo realizado por una fuerza constante se define como:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'W = F d cosθ'),
        React.createElement('p', {className: 'mb-2'}, 'donde F: magnitud de la fuerza, d: desplazamiento, θ: ángulo entre la fuerza y el desplazamiento.'),
        React.createElement('h5', { className: 'font-semibold text-gray-700 mt-3 mb-1' }, 'Condiciones:'),
        React.createElement('ul', { className: 'list-disc list-inside ml-4' },
            React.createElement('li', null, 'Si θ = 0° → W > 0: la fuerza favorece el movimiento.'),
            React.createElement('li', null, 'Si θ = 90° → W = 0: la fuerza no produce trabajo.'),
            React.createElement('li', null, 'Si θ = 180° → W < 0: la fuerza se opone al movimiento.')
        ),
        React.createElement('p', {className: 'mt-3'}, 'Unidad SI: joule (J). ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, '1 J = 1 N·m = 1 kg·m²/s²')),
        
        React.createElement('h4', { className: 'text-xl font-semibold font-serif text-brand-dark mb-2 mt-6' }, 'Potencia'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, 'Potencia media: Pₘ = W / Δt'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, 'Potencia instantánea: P = F⃗ ⋅ v⃗'),
        React.createElement('p', {className: 'mt-2'}, 'Unidad: watt (W). ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, '1 W = 1 J/s'))
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Energía Cinética'),
        React.createElement('p', {className: 'mb-2'}, 'La energía cinética (E', React.createElement('sub', null, 'c'), ') representa la energía asociada al movimiento de un cuerpo:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'E', React.createElement('sub', null, 'c'), ' = ½ mv²')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Teorema Trabajo–Energía'),
        React.createElement('p', {className: 'mb-2'}, 'El trabajo total realizado sobre un cuerpo es igual al cambio en su energía cinética:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'W', React.createElement('sub', null, 'total'), ' = ΔE', React.createElement('sub', null, 'c'), ' = E', React.createElement('sub', null, 'c,f'), ' - E', React.createElement('sub', null, 'c,i')),
        React.createElement('p', null, 'Si el trabajo es positivo, la energía cinética aumenta; si es negativo, disminuye.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Energía Potencial'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, 'Energía potencial gravitatoria: E', React.createElement('sub', null, 'p'), ' = mgh'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2' }, 'Energía potencial elástica: E', React.createElement('sub', null, 'pe'), ' = ½ kx²')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Principio de Conservación de la Energía Mecánica'),
        React.createElement('p', {className: 'mb-2'}, 'La energía mecánica es la suma de la energía cinética y la energía potencial: ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, 'Eₘ = E꜀ + Eₚ')),
        React.createElement('p', {className: 'mb-2'}, 'En un sistema donde no hay fuerzas disipativas (como fricción), la energía mecánica total se conserva:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'E', React.createElement('sub', null, 'c,i'), ' + E', React.createElement('sub', null, 'p,i'), ' = E', React.createElement('sub', null, 'c,f'), ' + E', React.createElement('sub', null, 'p,f')),
        React.createElement('p', {className: 'mt-4'}, 'Si existen pérdidas por fricción, se cumple:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'E', React.createElement('sub', null, 'm,i'), ' = E', React.createElement('sub', null, 'm,f'), ' + E', React.createElement('sub', null, 'disipada'))
    ),
     React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Unidades'),
        React.createElement('div', { className: "overflow-x-auto rounded-lg border" },
            React.createElement('table', { className: "w-full text-sm text-left bg-white" },
                React.createElement('thead', { className: "bg-gray-100" }, React.createElement('tr', null, React.createElement('th', { className: "p-3 font-semibold" }, 'Magnitud'), React.createElement('th', { className: "p-3 font-semibold" }, 'Unidad SI'), React.createElement('th', { className: "p-3 font-semibold" }, 'Símbolo'))),
                React.createElement('tbody', null,
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Trabajo / Energía'), React.createElement('td', { className: "p-3" }, 'joule'), React.createElement('td', { className: "p-3" }, 'J')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Potencia'), React.createElement('td', { className: "p-3" }, 'watt'), React.createElement('td', { className: "p-3" }, 'W')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Fuerza'), React.createElement('td', { className: "p-3" }, 'newton'), React.createElement('td', { className: "p-3" }, 'N')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Altura'), React.createElement('td', { className: "p-3" }, 'metro'), React.createElement('td', { className: "p-3" }, 'm'))
                )
            )
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Errores Frecuentes'),
        React.createElement('ul', { className: 'list-disc list-inside space-y-1' },
            React.createElement('li', null, 'Olvidar el signo del trabajo (según la dirección de la fuerza).'),
            React.createElement('li', null, 'Usar unidades inconsistentes (e.g., h en metros pero g en cm/s²).'),
            React.createElement('li', null, 'Confundir energía cinética con energía potencial.'),
            React.createElement('li', null, 'Aplicar el principio de conservación sin verificar si hay fricción.'),
            React.createElement('li', null, 'No diferenciar entre potencia media e instantánea.')
        )
    )
);

const unidad6Content = React.createElement('div', { className: "space-y-8 text-gray-800 leading-relaxed" },
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Introducción'),
        React.createElement('p', null, 'La cantidad de movimiento lineal, también llamada momento lineal o simplemente momento, es una magnitud física que describe el movimiento de un cuerpo en términos de su masa y su velocidad.'),
        React.createElement('p', { className: 'mt-2' }, 'Esta unidad estudia cómo la cantidad de movimiento se conserva en los sistemas de partículas, especialmente en colisiones y choques, tanto elásticos como inelásticos.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Conceptos Fundamentales'),
        React.createElement('h4', { className: 'text-xl font-semibold font-serif text-brand-dark mb-2' }, 'Cantidad de movimiento (p):'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'p⃗ = m v⃗'),
        React.createElement('p', { className: 'mb-2' }, 'donde m = masa del cuerpo (kg) y v⃗ = velocidad (m/s).'),
        React.createElement('p', null, 'Unidad SI: kilogramo metro por segundo (kg·m/s).'),
        
        React.createElement('h4', { className: 'text-xl font-semibold font-serif text-brand-dark mb-2 mt-6' }, 'Impulso'),
        React.createElement('p', { className: 'mb-2' }, 'El impulso de una fuerza es el producto de la fuerza aplicada y el intervalo de tiempo durante el cual actúa:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'I⃗ = F⃗ Δt'),
        React.createElement('p', { className: 'mb-2' }, 'Unidad: N·s (newton·segundo).'),
        React.createElement('p', { className: 'mt-4' }, 'Relación entre impulso y cantidad de movimiento:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'I⃗ = Δp⃗ = m v⃗', React.createElement('sub', null, 'f'), ' - m v⃗', React.createElement('sub', null, 'i'))
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Principio de Conservación de la Cantidad de Movimiento'),
        React.createElement('p', { className: 'mb-2' }, 'En un sistema aislado (sin fuerzas externas netas), la cantidad de movimiento total se conserva:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, '∑p⃗', React.createElement('sub', null, 'i'), ' = ∑p⃗', React.createElement('sub', null, 'f')),
        React.createElement('p', { className: 'mt-2' }, 'Esto significa que, aunque los cuerpos dentro del sistema puedan interactuar, el momento total antes y después de la interacción permanece constante.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Colisiones'),
        React.createElement('p', { className: 'mb-4' }, 'Las colisiones pueden clasificarse según la conservación de la energía cinética.'),
        React.createElement('h4', { className: 'text-xl font-semibold font-serif text-brand-dark mb-2' }, '1. Colisión Elástica'),
        React.createElement('p', { className: 'mb-2' }, 'Se conserva la cantidad de movimiento y la energía cinética total.'),
        React.createElement('div', { className: 'font-mono bg-gray-100 p-3 rounded my-2' },
            React.createElement('p', null, 'm₁v₁ᵢ + m₂v₂ᵢ = m₁v₁', React.createElement('sub', null, 'f'), ' + m₂v₂', React.createElement('sub', null, 'f')),
            React.createElement('p', { className: 'mt-2' }, '½m₁v₁ᵢ² + ½m₂v₂ᵢ² = ½m₁v₁', React.createElement('sub', null, 'f'), '² + ½m₂v₂', React.createElement('sub', null, 'f'), '²')
        ),
        React.createElement('h4', { className: 'text-xl font-semibold font-serif text-brand-dark mb-2 mt-6' }, '2. Colisión Inelástica'),
        React.createElement('p', { className: 'mb-2' }, 'Se conserva la cantidad de movimiento, pero no la energía cinética. Parte de la energía se transforma en calor, sonido o deformación.'),
        React.createElement('p', { className: 'mt-2 mb-2' }, 'Si los cuerpos quedan unidos tras la colisión (choque completamente inelástico):'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'm₁v₁ᵢ + m₂v₂ᵢ = (m₁ + m₂)v', React.createElement('sub', null, 'f'))
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Sistema de Partículas'),
        React.createElement('p', { className: 'mb-2' }, 'Para un sistema con varias partículas:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'P⃗', React.createElement('sub', null, 'total'), ' = ∑', React.createElement('sub', null, 'i'), ' m', React.createElement('sub', null, 'i'), 'v⃗', React.createElement('sub', null, 'i')),
        React.createElement('p', { className: 'mt-2' }, 'Si las fuerzas internas se anulan mutuamente (acción y reacción), solo las fuerzas externas pueden cambiar el momento total:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'dP⃗', React.createElement('sub', null, 'total'), '/dt = ∑F⃗', React.createElement('sub', null, 'ext')),
        React.createElement('p', { className: 'mt-2' }, 'Si ∑F⃗', React.createElement('sub', null, 'ext'), ' = 0, entonces P⃗', React.createElement('sub', null, 'total'), ' es constante.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Choques en Una Dimensión'),
        React.createElement('p', { className: 'mb-2' }, 'Ejemplo general: Dos cuerpos que colisionan sobre una línea recta (sin rotación ni rozamiento). Aplicando conservación del momento:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'm₁v₁ᵢ + m₂v₂ᵢ = m₁v₁', React.createElement('sub', null, 'f'), ' + m₂v₂', React.createElement('sub', null, 'f')),
        React.createElement('p', { className: 'mt-2 mb-2' }, 'Para choques elásticos, además:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'v₁ᵢ - v₂ᵢ = -(v₁', React.createElement('sub', null, 'f'), ' - v₂', React.createElement('sub', null, 'f'), ')'),
        React.createElement('p', { className: 'mt-2' }, 'Estas dos ecuaciones permiten resolver las velocidades finales.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Choques en Dos Dimensiones'),
        React.createElement('p', { className: 'mb-2' }, 'Cuando el choque ocurre en un plano, se aplica la conservación del momento en cada eje:'),
        React.createElement('div', { className: 'font-mono bg-gray-100 p-3 rounded my-2' },
            React.createElement('p', null, '∑p', React.createElement('sub', null, 'x,i'), ' = ∑p', React.createElement('sub', null, 'x,f')),
            React.createElement('p', { className: 'mt-2' }, '∑p', React.createElement('sub', null, 'y,i'), ' = ∑p', React.createElement('sub', null, 'y,f'))
        ),
         React.createElement('p', { className: 'mt-2' }, 'Cada componente se conserva por separado si no hay fuerzas externas en esa dirección.')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Relación con Fuerza y Aceleración'),
        React.createElement('p', { className: 'mb-2' }, 'De la Segunda Ley de Newton:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'F⃗', React.createElement('sub', null, 'net'), ' = dp⃗/dt'),
        React.createElement('p', { className: 'mt-2' }, 'Si la masa es constante: ', React.createElement('code', { className: 'bg-gray-200 p-1 rounded-sm font-mono' }, 'F⃗', React.createElement('sub', null, 'net'), ' = ma⃗')),
        React.createElement('p', { className: 'mt-2' }, 'Esta forma general permite aplicar la ley incluso cuando la masa varía (por ejemplo, en cohetes o sistemas abiertos).')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Energía en Colisiones'),
        React.createElement('p', { className: 'mb-2' }, 'En colisiones elásticas, la energía cinética total se conserva.'),
        React.createElement('p', { className: 'mb-2' }, 'En inelásticas, parte se disipa:'),
        React.createElement('p', { className: 'font-mono bg-gray-100 p-3 rounded my-2 text-center' }, 'E', React.createElement('sub', null, 'c, perdida'), ' = (½m₁v₁ᵢ² + ½m₂v₂ᵢ²) - (½m₁v₁', React.createElement('sub', null, 'f'), '² + ½m₂v₂', React.createElement('sub', null, 'f'), '²)')
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Unidades'),
        React.createElement('div', { className: "overflow-x-auto rounded-lg border" },
            React.createElement('table', { className: "w-full text-sm text-left bg-white" },
                React.createElement('thead', { className: "bg-gray-100" }, React.createElement('tr', null, React.createElement('th', { className: "p-3 font-semibold" }, 'Magnitud'), React.createElement('th', { className: "p-3 font-semibold" }, 'Unidad SI'), React.createElement('th', { className: "p-3 font-semibold" }, 'Símbolo'))),
                React.createElement('tbody', null,
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Cantidad de movimiento'), React.createElement('td', { className: "p-3" }, 'kg·m/s'), React.createElement('td', { className: "p-3" }, 'p')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Impulso'), React.createElement('td', { className: "p-3" }, 'N·s'), React.createElement('td', { className: "p-3" }, 'I')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Fuerza'), React.createElement('td', { className: "p-3" }, 'N'), React.createElement('td', { className: "p-3" }, 'F')),
                    React.createElement('tr', { className: "border-t" }, React.createElement('td', { className: "p-3" }, 'Energía cinética'), React.createElement('td', { className: "p-3" }, 'J'), React.createElement('td', { className: "p-3" }, 'E', React.createElement('sub', null, 'c')))
                )
            )
        )
    ),
    React.createElement('section', null,
        React.createElement('h3', { className: "text-2xl font-bold font-serif text-brand-dark mb-3" }, 'Errores Frecuentes'),
        React.createElement('ul', { className: 'list-disc list-inside space-y-1' },
            React.createElement('li', null, 'No identificar si el choque es elástico o inelástico antes de aplicar ecuaciones.'),
            React.createElement('li', null, 'Omitir el signo de la velocidad (dirección del movimiento).'),
            React.createElement('li', null, 'Confundir conservación de energía con conservación de momento.'),
            React.createElement('li', null, 'Usar masas o velocidades en unidades diferentes.'),
            React.createElement('li', null, 'No aplicar la conservación del momento en ambos ejes cuando el choque es bidimensional.')
        )
    )
);


export const unidades: Unidad[] = [
  {
    id: '1',
    title: 'Unidad 1 – Medidas',
    description: 'Introducción a los conceptos fundamentales de la medición en física, instrumentos y manejo de errores.',
    goals: [
      "Comprender los conceptos básicos de medición y sistemas de unidades.",
      "Realizar conversiones de unidades utilizando prefijos y factores de conversión.",
      "Identificar los tipos de errores en las mediciones y cómo cuantificarlos.",
      "Aplicar las reglas de cifras significativas y redondeo en los cálculos.",
      "Conocer los instrumentos de medición comunes y sus precisiones."
    ],
    content: unidad1Content,
    activities: ["Actividad práctica de medición de objetos cotidianos.", "Cuestionario sobre conceptos de medición y errores."],
    resources: ["Guía de laboratorio sobre mediciones.", "Simulador de vernier y micrómetro."]
  },
  {
    id: '2',
    title: 'Unidad 2 – Vectores',
    description: 'Estudio de las magnitudes vectoriales, sus operaciones y representaciones gráficas.',
    goals: [
      "Diferenciar entre magnitudes escalares y vectoriales.",
      "Realizar operaciones de suma, resta y producto de vectores.",
      "Descomponer y componer vectores en sus componentes rectangulares."
    ],
    content: unidad2Content,
    activities: ["Ejercicios interactivos de suma de vectores.", "Uso de simuladores para visualizar operaciones vectoriales."],
    resources: ["Video tutorial sobre descomposición vectorial.", "PhET: Suma de Vectores."]
  },
  {
    id: '3',
    title: 'Unidad 3 – Cinemática',
    description: 'Análisis del movimiento de los cuerpos sin considerar las causas que lo producen.',
    goals: [
        "Describir el movimiento en una y dos dimensiones.",
        "Analizar e interpretar gráficas de posición, velocidad y aceleración.",
        "Resolver problemas de movimiento rectilíneo uniforme (MRU) y uniformemente acelerado (MRUA)."
    ],
    content: unidad3Content,
    activities: ["Análisis de videos para extraer datos de movimiento.", "Resolución de problemas de encuentro y persecución."],
    resources: ["Simulador de movimiento de proyectiles.", "Applet de GeoGebra para gráficas de cinemática."]
  },
  {
    id: '4',
    title: 'Unidad 4 – Dinámica',
    description: 'Estudio de las causas del movimiento y las interacciones entre cuerpos a través de las Leyes de Newton.',
    goals: [
        "Comprender y aplicar las tres Leyes de Newton.",
        "Identificar y calcular diferentes tipos de fuerzas (peso, normal, fricción, tensión).",
        "Construir y utilizar diagramas de cuerpo libre para resolver problemas."
    ],
    content: unidad4Content,
    activities: ["Ejercicios guiados sobre aplicación de las Leyes de Newton.", "Simulaciones de planos inclinados y sistemas de poleas."],
    resources: ["Guía de resolución de problemas con DCL.", "Simulador PhET: Fuerzas y Movimiento."]
  },
  {
    id: '5',
    title: 'Unidad 5 – Trabajo, Energía y Conservación',
    description: 'Análisis del movimiento desde la perspectiva de la energía y su conservación.',
    goals: [
        "Definir y calcular trabajo, potencia y energía.",
        "Comprender el Teorema del Trabajo y la Energía.",
        "Aplicar el principio de conservación de la energía mecánica."
    ],
    content: unidad5Content,
    activities: ["Casos de aplicación en montañas rusas y péndulos.", "Problemas de cálculo de trabajo y energía."],
    resources: ["Simulador PhET: Pista de Patinaje - Energía.", "Videos sobre transformaciones de energía."]
  },
  {
    id: '6',
    title: 'Unidad 6 – Conservación de la Cantidad de Movimiento Lineal',
    description: 'Estudio de las colisiones y la conservación del momento lineal.',
    goals: [
        "Definir impulso y cantidad de movimiento.",
        "Aplicar el principio de conservación de la cantidad de movimiento lineal.",
        "Diferenciar entre choques elásticos e inelásticos."
    ],
    content: unidad6Content,
    activities: ["Problemas resueltos de choques.", "Análisis de videos de colisiones y experimentos virtuales."],
    resources: ["Simulador de colisiones en 2D.", "Guía de problemas sobre cantidad de movimiento."]
  }
];


export const recursos: Recurso[] = [
  { id: '2', title: 'Simulaciones PhET', description: 'Explora conceptos de física de forma interactiva.', type: 'simulacion', link: 'https://phet.colorado.edu/en/simulations/filter?type=html' },
  { id: '3', title: 'Simulaciones GeoGebra', description: 'Visualiza conceptos matemáticos y físicos.', type: 'simulacion', link: 'https://www.geogebra.org/calculator' },
  { id: '4', title: 'Khan Academy - Física', description: 'Videos y lecturas recomendadas para reforzar conceptos.', type: 'lectura', link: 'https://pt.khanacademy.org/science/physics' },
];

export const actividades: Actividad[] = [
  { id: '1', title: 'Cuestionarios de Práctica', description: 'Cuestionarios en línea para autoevaluar tu comprensión de cada unidad.', type: 'ejercicio', link: '#' },
  { id: '2', title: 'Portafolio de Evidencias', description: 'Instrucciones y lineamientos para la compilación de tu portafolio de evidencias.', type: 'portafolio' },
  { id: '3', title: 'Proyecto Final', description: 'Detalles sobre el proyecto final del curso, incluyendo objetivos, entregables y fechas límite.', type: 'proyecto' }
];

export const evaluaciones: Evaluacion[] = [
  { id: '1', title: 'Criterios de Evaluación', description: 'Documento detallado con los porcentajes y criterios para la calificación final.' },
  // FIX: Corrected a typo `id:- '2'` to `id: '2'` to ensure the ID is a valid string.
  { id: '2', title: 'Rúbricas de Evaluación', description: 'Consulta las rúbricas para reportes de laboratorio, proyectos y portafolio.' },
  { id: '3', title: 'Examen Parcial 1', description: 'Instrucciones y enlace para el primer examen parcial.', link: '#' },
  { id: '4', title: 'Examen Parcial 2', description: 'Instrucciones y enlace para el segundo examen parcial.', link: '#' }
];

// FIX: Add and export the `noticias` constant to resolve the import error in `NoticiasPage.tsx`.
export const noticias: Noticia[] = [
  {
    id: '1',
    date: '25 de Julio, 2025',
    title: 'Recordatorio: Examen Parcial 1',
    content: 'Se les recuerda que el primer examen parcial se llevará a cabo la próxima semana. Cubrirá las unidades 1 y 2. ¡Asegúrense de repasar los materiales y completar las actividades de práctica!',
  },
  {
    id: '2',
    date: '15 de Julio, 2025',
    title: 'Nuevos Recursos Disponibles',
    content: 'Se han añadido nuevas simulaciones interactivas en la sección de Recursos para la Unidad 3: Cinemática. Les animamos a explorarlas para reforzar su comprensión del movimiento de proyectiles.',
  },
  {
    id: '3',
    date: '1 de Julio, 2025',
    title: 'Bienvenidos al Curso de Física I',
    content: '¡Bienvenidos al portal del alumno para el curso de Física I! Aquí encontrarán todo el material necesario para el semestre. Por favor, exploren las diferentes secciones para familiarizarse con la plataforma.',
  },
];
