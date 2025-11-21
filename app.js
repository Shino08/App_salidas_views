// Salidas App - JavaScript Logic
// Simulated data storage using localStorage

class SalidasApp {
    constructor() {
        this.currentUser = this.getCurrentUser();
        this.salidas = this.getSalidas();
        this.initializeApp();
    }

    initializeApp() {
        // Initialize default data if first time
        if (!localStorage.getItem('salidas_initialized')) {
            this.initializeDefaultData();
        }
    }

    initializeDefaultData() {
        const defaultUser = {
            id: 'user_1',
            nombre: 'María',
            email: 'maria@example.com',
            avatar: 'M',
            color: 'from-purple-400 to-pink-500'
        };

        const defaultSalidas = [
            {
                id: 'salida_1',
                nombre: '🍕 Cena con amigos',
                categoria: 'comida',
                emoji: '🍕',
                color: 'from-orange-400 to-pink-500',
                codigo: 'ABC123',
                createdAt: new Date().toISOString(),
                estado: 'activa',
                miembros: [
                    { id: 'user_1', nombre: 'María', avatar: 'M', color: 'from-purple-400 to-pink-500', pagado: 120 },
                    { id: 'user_2', nombre: 'Juan', avatar: 'J', color: 'from-blue-400 to-cyan-500', pagado: 200 },
                    { id: 'user_3', nombre: 'Ana', avatar: 'A', color: 'from-green-400 to-emerald-500', pagado: 160 },
                    { id: 'user_4', nombre: 'Carlos', avatar: 'C', color: 'from-yellow-400 to-orange-500', pagado: 0 },
                    { id: 'user_5', nombre: 'Laura', avatar: 'L', color: 'from-red-400 to-pink-500', pagado: 0 },
                    { id: 'user_6', nombre: 'Pedro', avatar: 'P', color: 'from-indigo-400 to-purple-500', pagado: 0 }
                ],
                gastos: [
                    { id: 'gasto_1', descripcion: 'Pizza y bebidas', monto: 200, pagadoPor: 'user_2', categoria: 'comida', fecha: new Date().toISOString() },
                    { id: 'gasto_2', descripcion: 'Postre', monto: 160, pagadoPor: 'user_3', categoria: 'comida', fecha: new Date().toISOString() },
                    { id: 'gasto_3', descripcion: 'Propina', monto: 120, pagadoPor: 'user_1', categoria: 'otro', fecha: new Date().toISOString() }
                ]
            },
            {
                id: 'salida_2',
                nombre: '🏖️ Fin de semana playa',
                categoria: 'viaje',
                emoji: '🏖️',
                color: 'from-blue-500 to-cyan-500',
                codigo: 'XYZ789',
                createdAt: new Date(Date.now() - 86400000).toISOString(),
                estado: 'activa',
                miembros: [
                    { id: 'user_1', nombre: 'María', avatar: 'M', color: 'from-purple-400 to-pink-500', pagado: 0 },
                    { id: 'user_7', nombre: 'Carlos', avatar: 'C', color: 'from-yellow-400 to-orange-500', pagado: 300 },
                    { id: 'user_8', nombre: 'Laura', avatar: 'L', color: 'from-red-400 to-pink-500', pagado: 325 },
                    { id: 'user_9', nombre: 'Sofía', avatar: 'S', color: 'from-teal-400 to-cyan-500', pagado: 0 }
                ],
                gastos: [
                    { id: 'gasto_4', descripcion: 'Hotel', monto: 300, pagadoPor: 'user_7', categoria: 'alojamiento', fecha: new Date(Date.now() - 86400000).toISOString() },
                    { id: 'gasto_5', descripcion: 'Comida', monto: 325, pagadoPor: 'user_8', categoria: 'comida', fecha: new Date(Date.now() - 86400000).toISOString() }
                ]
            }
        ];

        localStorage.setItem('current_user', JSON.stringify(defaultUser));
        localStorage.setItem('salidas', JSON.stringify(defaultSalidas));
        localStorage.setItem('salidas_initialized', 'true');
    }

    getCurrentUser() {
        const user = localStorage.getItem('current_user');
        return user ? JSON.parse(user) : null;
    }

    getSalidas() {
        const salidas = localStorage.getItem('salidas');
        return salidas ? JSON.parse(salidas) : [];
    }

    saveSalidas() {
        localStorage.setItem('salidas', JSON.stringify(this.salidas));
    }

    getSalidaById(id) {
        return this.salidas.find(s => s.id === id);
    }

    createSalida(data) {
        const newSalida = {
            id: 'salida_' + Date.now(),
            nombre: data.nombre,
            categoria: data.categoria,
            emoji: data.emoji,
            color: data.color,
            codigo: this.generateCode(),
            createdAt: new Date().toISOString(),
            estado: 'activa',
            miembros: [
                {
                    id: this.currentUser.id,
                    nombre: this.currentUser.nombre,
                    avatar: this.currentUser.avatar,
                    color: this.currentUser.color,
                    pagado: 0
                }
            ],
            gastos: []
        };
        this.salidas.push(newSalida);
        this.saveSalidas();
        return newSalida;
    }

    addGasto(salidaId, gasto) {
        const salida = this.getSalidaById(salidaId);
        if (salida) {
            const newGasto = {
                id: 'gasto_' + Date.now(),
                ...gasto,
                fecha: new Date().toISOString()
            };
            salida.gastos.push(newGasto);
            
            // Update member payment
            const miembro = salida.miembros.find(m => m.id === gasto.pagadoPor);
            if (miembro) {
                miembro.pagado += gasto.monto;
            }
            
            this.saveSalidas();
            return newGasto;
        }
        return null;
    }

    calculateBalance(salidaId) {
        const salida = this.getSalidaById(salidaId);
        if (!salida) return null;

        const totalGastado = salida.gastos.reduce((sum, g) => sum + g.monto, 0);
        const porPersona = totalGastado / salida.miembros.length;

        const balances = salida.miembros.map(m => ({
            ...m,
            debe: porPersona,
            balance: m.pagado - porPersona
        }));

        return {
            totalGastado,
            porPersona,
            balances,
            pagos: this.calculatePayments(balances)
        };
    }

    calculatePayments(balances) {
        const deudores = balances.filter(b => b.balance < 0).map(b => ({ ...b, balance: Math.abs(b.balance) }));
        const acreedores = balances.filter(b => b.balance > 0);
        const pagos = [];

        deudores.forEach(deudor => {
            let restante = deudor.balance;
            
            acreedores.forEach(acreedor => {
                if (restante > 0 && acreedor.balance > 0) {
                    const monto = Math.min(restante, acreedor.balance);
                    pagos.push({
                        de: deudor,
                        para: acreedor,
                        monto: monto
                    });
                    restante -= monto;
                    acreedor.balance -= monto;
                }
            });
        });

        return pagos;
    }

    generateCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }

    joinSalida(codigo) {
        const salida = this.salidas.find(s => s.codigo === codigo);
        if (salida) {
            const alreadyMember = salida.miembros.some(m => m.id === this.currentUser.id);
            if (!alreadyMember) {
                salida.miembros.push({
                    id: this.currentUser.id,
                    nombre: this.currentUser.nombre,
                    avatar: this.currentUser.avatar,
                    color: this.currentUser.color,
                    pagado: 0
                });
                this.saveSalidas();
            }
            return salida;
        }
        return null;
    }
}

// Modal Management
class ModalManager {
    static show(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        }
    }

    static hide(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = 'auto';
        }
    }

    static confirm(title, message, onConfirm) {
        const modalHTML = `
            <div id="confirmModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 transform transition-all">
                    <h3 class="text-xl font-bold text-gray-800 mb-2">${title}</h3>
                    <p class="text-gray-600 mb-6">${message}</p>
                    <div class="flex gap-3">
                        <button onclick="ModalManager.hide('confirmModal')" class="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                            Cancelar
                        </button>
                        <button id="confirmBtn" class="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
                            Confirmar
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        document.getElementById('confirmBtn').addEventListener('click', () => {
            onConfirm();
            ModalManager.hide('confirmModal');
            document.getElementById('confirmModal').remove();
        });
    }

    static success(title, message, onClose) {
        const modalHTML = `
            <div id="successModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 transform transition-all text-center">
                    <div class="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">${title}</h3>
                    <p class="text-gray-600 mb-6">${message}</p>
                    <button id="successBtn" class="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
                        Entendido
                    </button>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        document.getElementById('successBtn').addEventListener('click', () => {
            ModalManager.hide('successModal');
            document.getElementById('successModal').remove();
            if (onClose) onClose();
        });
    }

    static error(title, message) {
        const modalHTML = `
            <div id="errorModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 transform transition-all text-center">
                    <div class="w-16 h-16 bg-gradient-to-br from-red-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">${title}</h3>
                    <p class="text-gray-600 mb-6">${message}</p>
                    <button id="errorBtn" class="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
                        Cerrar
                    </button>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        document.getElementById('errorBtn').addEventListener('click', () => {
            ModalManager.hide('errorModal');
            document.getElementById('errorModal').remove();
        });
    }
}

// Initialize app
const app = new SalidasApp();
