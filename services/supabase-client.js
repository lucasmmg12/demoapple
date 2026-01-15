// Mock Supabase client for demo purposes
// This file mimics the interface of services/supabase-client.js but returns static data.
// All functions return Promises to match async behavior.

// Helper to simulate async delay
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Generate mock conversations
const mockConversations = [];
for (let i = 1; i <= 30; i++) {
    const phone = `+54911${Math.floor(1000000 + Math.random() * 9000000)}`;
    const cleanedPhone = phone.replace(/\D/g, '');
    mockConversations.push({
        id: `temp_${cleanedPhone}`,
        created_at: new Date(Date.now() - Math.random() * 1e9).toISOString(),
        cliente_id: `temp_${cleanedPhone}`,
        clientes: {
            id: `temp_${cleanedPhone}`,
            nombre: `Cliente ${i}`,
            telefono: cleanedPhone,
            plataforma: 'whatsapp',
            ultima_interaccion: new Date().toISOString(),
            intencion: 'consulta',
            crm_stage: 'consulta',
        },
        resumen_breve: `Mensaje de ejemplo ${i}`,
        intencion_detectada: 'consulta',
        vendedor_asignado: null,
        no_leido: false,
    });
}

// Add a deterministic conversation for demo purposes
const demoPhone = '5491123456789';
mockConversations.push({
    id: `temp_${demoPhone}`,
    created_at: new Date().toISOString(),
    cliente_id: `temp_${demoPhone}`,
    clientes: {
        id: `temp_${demoPhone}`,
        nombre: 'Lucas',
        telefono: demoPhone,
        plataforma: 'whatsapp',
        ultima_interaccion: new Date().toISOString(),
        intencion: 'consulta',
        crm_stage: 'consulta',
    },
    resumen_breve: 'Hola, estoy interesado en el iPhone 12',
    intencion_detectada: 'consulta',
    vendedor_asignado: null,
    no_leido: false,
});

// Generate mock messages per phone
function generateMockMessages(phone) {
    const msgs = [];
    const count = Math.floor(3 + Math.random() * 5);
    for (let i = 0; i < count; i++) {
        const isMine = Math.random() > 0.5;
        msgs.push({
            cliente_telefono: phone,
            contenido: isMine ? `Respuesta del vendedor ${i}` : `Consulta del cliente ${i}`,
            es_mio: isMine,
            created_at: new Date(Date.now() - (count - i) * 60000).toISOString(),
        });
    }
    return msgs;
}

// Mock data for products
const mockProducts = [];
for (let i = 1; i <= 25; i++) {
    mockProducts.push({
        id: i,
        modelo: `iPhone ${i}`,
        almacenamiento: ['64GB', '128GB', '256GB'][i % 3],
        precio_usd: 699 + i * 10,
        activo: true,
        foto_url: 'https://via.placeholder.com/150',
    });
}

// Mock data for categories (exactly matching admin-finance.js logic)
const mockCategories = [
    { id: 1, name: 'Venta de Equipos', type: 'INCOME' },
    { id: 2, name: 'Servicio Tecnico', type: 'INCOME' },
    { id: 3, name: 'Venta de Accesorios', type: 'INCOME' },
    { id: 4, name: 'Alquiler', type: 'EXPENSE' },
    { id: 5, name: 'Sueldos', type: 'EXPENSE' },
    { id: 6, name: 'Publicidad', type: 'EXPENSE' },
    { id: 7, name: 'Insumos', type: 'EXPENSE' },
];

// Helper to generate a random date within the last N days
function randomPastDate(days) {
    const now = Date.now();
    const past = now - Math.floor(Math.random() * days * 24 * 60 * 60 * 1000);
    return new Date(past).toISOString();
}

// Mock data for financial transactions
const mockTransactions = [];
for (let i = 1; i <= 100; i++) {
    const isIncome = Math.random() > 0.4;
    const type = isIncome ? 'INCOME' : 'EXPENSE';
    const categoriesByType = mockCategories.filter(c => c.type === type);
    const category = categoriesByType[Math.floor(Math.random() * categoriesByType.length)];
    const amount = parseFloat((Math.random() * 2000 + 50).toFixed(2));
    const pm = ['Efectivo', 'Transferencia', 'Tarjeta'][Math.floor(Math.random() * 3)];

    // Distribute half in the current month to ensure charts look full
    // And force at least 5 to be "today" for the KPIs
    let date;
    if (i <= 5) {
        date = new Date().toISOString(); // Today
    } else if (i <= 50) {
        // Random date in the current month
        const now = new Date();
        const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
        const currentTs = now.getTime();
        const randomTs = firstOfMonth + Math.random() * (currentTs - firstOfMonth);
        date = new Date(randomTs).toISOString();
    } else {
        date = randomPastDate(90);
    }

    mockTransactions.push({
        id: i,
        date: date,
        type: type,
        amount,
        currency: 'USD',
        exchange_rate: 1485,
        description: `${category.name} - Movimiento mock ${i} (${pm})`,
        category_id: category.id,
        transaction_categories: { name: category.name, type: category.type },
        payment_methods: { name: pm },
    });
}

// Exported mock functions
export async function obtenerConversaciones(clienteId = null) {
    await delay(100);
    if (clienteId) {
        return mockConversations.filter(c => c.cliente_id === clienteId);
    }
    return mockConversations;
}

export async function obtenerHistorialMensajes(telefono) {
    await delay(100);
    const cleaned = telefono.replace(/\D/g, '');
    return generateMockMessages(cleaned);
}

export async function obtenerProductos(filtros = {}) {
    await delay(100);
    if (filtros.almacenamiento) {
        return mockProducts.filter(p => p.almacenamiento === filtros.almacenamiento);
    }
    return mockProducts;
}

export async function obtenerProductoPorId(id) {
    await delay(20);
    return mockProducts.find(p => p.id === Number(id)) || null;
}

export async function obtenerMensajesAutomaticos() {
    await delay(50);
    return [];
}

export async function obtenerMensajesProgramados() {
    await delay(50);
    return [];
}

export async function obtenerCotizacionDolar() {
    await delay(20);
    return { valor: 1485.0, fuente: 'mock' };
}

export async function crearProducto(producto) { await delay(50); return { ...producto, id: Date.now() }; }
export async function actualizarProducto(productoId, producto) { await delay(50); return { id: productoId, ...producto }; }
export async function eliminarProducto(productoId) { await delay(20); return true; }
export async function obtenerClientePorId(id) {
    await delay(20);
    const conv = mockConversations.find(c => c.cliente_id === id);
    return conv ? conv.clientes : null;
}
export async function actualizarConversacion(id, updates) { await delay(20); return []; }

export async function obtenerConversacionPorId(id) {
    await delay(20);
    const conv = mockConversations.find(c => c.id === id);
    if (!conv) {
        return {
            id,
            created_at: new Date().toISOString(),
            clientes: {
                id,
                nombre: 'Cliente Desconocido',
                telefono: id.replace('temp_', ''),
                plataforma: 'whatsapp',
                ultima_interaccion: new Date().toISOString(),
                intencion: 'consulta',
                crm_stage: 'consulta',
            },
            resumen_breve: 'Sin datos',
            resumen_detallado: '',
            intencion_detectada: 'consulta',
            historial_completo: [],
        };
    }
    return {
        id: conv.id,
        created_at: conv.created_at,
        clientes: conv.clientes,
        resumen_breve: conv.resumen_breve,
        resumen_detallado: conv.resumen_breve,
        intencion_detectada: conv.intencion_detectada,
        historial_completo: [],
    };
}

export async function crearMensajeAutomatico(m) { return m; }
export async function actualizarMensajeAutomatico(id, cambios) { return cambios; }
export async function eliminarMensajeAutomatico(id) { return true; }
export async function programarNuevoMensaje() { return true; }
export async function eliminarMensajeProgramado(id) { return true; }

// Financial functions
export async function obtenerCategoriasTransaccion() {
    await delay(20);
    return mockCategories;
}

export async function obtenerUltimasTransacciones(filtros = {}, page = 1, pageSize = 50) {
    await delay(20);
    let filtered = [...mockTransactions];

    // For demo, if "Todo" is selected, we return everything.
    // Ensure the app logic for filters matches these keys.
    if (filtros.fechaInicio) {
        filtered = filtered.filter(t => new Date(t.date) >= new Date(filtros.fechaInicio));
    }
    if (filtros.fechaFin) {
        filtered = filtered.filter(t => new Date(t.date) <= new Date(filtros.fechaFin));
    }
    if (filtros.tipo && filtros.tipo !== '' && filtros.tipo !== 'all') {
        filtered = filtered.filter(t => t.type === filtros.tipo);
    }

    // Sort by date descending
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const data = filtered.slice(start, end);

    return { data, total };
}

export async function obtenerResumenFinanciero(fechaInicio, fechaFin) {
    await delay(20);
    // CRITICAL: The app code (admin-finance.js) uses this function to fetch 
    // ALL transactions for the period to render charts, so we must return the array.
    let filtered = [...mockTransactions];
    if (fechaInicio) {
        filtered = filtered.filter(t => new Date(t.date) >= new Date(fechaInicio));
    }
    if (fechaFin) {
        filtered = filtered.filter(t => new Date(t.date) <= new Date(fechaFin));
    }
    return filtered;
}

export async function obtenerTransaccionPorId(id) {
    await delay(20);
    return mockTransactions.find(t => t.id === Number(id) || t.id === id) || null;
}

export async function crearTransaccion(transaccion) {
    await delay(20);
    const newTx = { ...transaccion, id: Date.now() };
    mockTransactions.push(newTx);
    return newTx;
}

export async function actualizarTransaccion(id, cambios) {
    await delay(20);
    const index = mockTransactions.findIndex(t => t.id === id);
    if (index !== -1) {
        mockTransactions[index] = { ...mockTransactions[index], ...cambios };
    }
    return { id, ...cambios };
}

export async function eliminarTransaccion(id) {
    await delay(20);
    const index = mockTransactions.findIndex(t => t.id === id);
    if (index !== -1) {
        mockTransactions.splice(index, 1);
    }
    return true;
}

export async function registrarMovimientoInventario(movimiento) { await delay(20); return movimiento; }

export async function suscribirseAConversaciones(callback) {
    console.log('[Mock] suscribirseAConversaciones called');
    return { unsubscribe: () => { } };
}

export async function suscribirseAClientes(callback) {
    console.log('[Mock] suscribirseAClientes called');
    return { unsubscribe: () => { } };
}

// Export a default dummy supabase object to keep compatibility
const dummySupabase = {
    from: () => ({
        select: () => ({
            order: () => ({ limit: () => ({ single: () => ({ data: null }) }) })
        })
    })
};
export default dummySupabase;
