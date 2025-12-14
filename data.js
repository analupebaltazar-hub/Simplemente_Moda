// data.js - BASE DE DATOS COMPLETA DE PRODUCTOS
const productosDB = {
    hombres: [
        { 
            id: 1, 
            nombre: "Camisa Casual Slim Fit", 
            precio: 34.99, 
            categoria: "camisas", 
            imagen: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop",
            descripcion: "Camisa de algodón con corte slim fit, perfecta para el día a día.",
            tallas: ["S", "M", "L", "XL"],
            colores: ["Blanco", "Azul", "Negro"],
            destacado: true
        },
        { 
            id: 2, 
            nombre: "Jeans Denim Clásico", 
            precio: 49.99, 
            categoria: "pantalones", 
            imagen: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop",
            descripcion: "Jeans de denim de alta calidad, corte recto.",
            tallas: ["28", "30", "32", "34"],
            colores: ["Azul", "Negro"],
            destacado: true
        },
        { 
            id: 3, 
            nombre: "Zapatos Oxford Negros", 
            precio: 79.99, 
            categoria: "zapatos", 
            imagen: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w-400&h=500&fit=crop",
            descripcion: "Zapatos Oxford de cuero genuino para ocasiones formales.",
            tallas: ["40", "41", "42", "43"],
            colores: ["Negro", "Marrón"],
            destacado: true
        },
        { 
            id: 4, 
            nombre: "Cinturón de Cuero", 
            precio: 24.99, 
            categoria: "accesorios", 
            imagen: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=400&h=500&fit=crop",
            descripcion: "Cinturón de cuero genuino con hebilla de acero.",
            tallas: ["M", "L"],
            colores: ["Negro", "Marrón"],
            destacado: false
        },
        { 
            id: 5, 
            nombre: "Chaqueta de Mezclilla", 
            precio: 69.99, 
            categoria: "chaquetas", 
            imagen: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
            descripcion: "Chaqueta de mezclilla desgastada, estilo casual.",
            tallas: ["M", "L", "XL"],
            colores: ["Azul", "Negro"],
            destacado: true
        },
        { 
            id: 6, 
            nombre: "Polo Deportivo", 
            precio: 29.99, 
            categoria: "camisas", 
            imagen: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=500&fit=crop",
            descripcion: "Polo de microfibra para actividades deportivas.",
            tallas: ["S", "M", "L"],
            colores: ["Blanco", "Negro", "Azul"],
            destacado: false
        }
    ],
    
    mujeres: [
        { 
            id: 101, 
            nombre: "Vestido Floral Verano", 
            precio: 45.99, 
            categoria: "vestidos", 
            imagen: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
            descripcion: "Vestido floral ligero, perfecto para el verano.",
            tallas: ["XS", "S", "M", "L"],
            colores: ["Rosa", "Azul", "Blanco"],
            destacado: true
        },
        { 
            id: 102, 
            nombre: "Blusa de Seda", 
            precio: 39.99, 
            categoria: "blusas", 
            imagen: "https://images.unsplash.com/photo-1585487000160-6eb9ce6b5aae?w=400&h=500&fit=crop",
            descripcion: "Blusa de seda natural, elegante y cómoda.",
            tallas: ["S", "M", "L"],
            colores: ["Blanco", "Negro", "Beige"],
            destacado: true
        },
        { 
            id: 103, 
            nombre: "Falda Plisada", 
            precio: 34.99, 
            categoria: "faldas", 
            imagen: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
            descripcion: "Falda plisada de poliéster, movimiento elegante.",
            tallas: ["XS", "S", "M"],
            colores: ["Negro", "Rojo", "Azul Marino"],
            destacado: false
        }
    ],
    
    nuevo: [
        { 
            id: 201, 
            nombre: "Sudadera Oversize", 
            precio: 44.99, 
            categoria: "sudaderas", 
            genero: "unisex",
            imagen: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
            descripcion: "Sudadera oversize con capucha, cómoda y moderna.",
            destacado: true
        },
        { 
            id: 202, 
            nombre: "Set Deportivo", 
            precio: 64.99, 
            categoria: "deportivo", 
            genero: "mujeres",
            imagen: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=500&fit=crop",
            descripcion: "Set deportivo de 2 piezas, transpirable y elástico.",
            destacado: true
        }
    ],
    
    ofertas: [
        { 
            id: 301, 
            nombre: "Camisa 50% OFF", 
            precio: 17.50, 
            precio_original: 34.99,
            categoria: "camisas", 
            genero: "hombres",
            imagen: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop",
            descuento: 50,
            destacado: true
        },
        { 
            id: 302, 
            nombre: "Vestido -30%", 
            precio: 32.19, 
            precio_original: 45.99,
            categoria: "vestidos", 
            genero: "mujeres",
            imagen: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
            descuento: 30,
            destacado: true
        }
    ]
};

// Inicializar localStorage si no existe
if (typeof localStorage !== 'undefined') {
    if (!localStorage.getItem('productosDB')) {
        localStorage.setItem('productosDB', JSON.stringify(productosDB));
    }
    
    // Inicializar carrito y favoritos si no existen
    if (!localStorage.getItem('carrito')) {
        localStorage.setItem('carrito', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('favoritos')) {
        localStorage.setItem('favoritos', JSON.stringify([]));
    }
}

console.log("Base de datos de productos cargada correctamente");