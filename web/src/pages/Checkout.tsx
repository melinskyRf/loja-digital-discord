import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { usePurchases } from '../contexts/PurchaseContext';
import { useStore } from '../contexts/StoreContext';
import { CreditCard, Shield, Clock, Smartphone, Banknote, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { addPurchase } = usePurchases();
  const { incrementSales } = useStore();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit');

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Login Necessário</h2>
          <p className="text-text-secondary mb-4">
            Você precisa estar logado para finalizar a compra.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="btn-primary"
          >
            Fazer Login
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleCheckout = async () => {
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Add purchases to history
    items.forEach(item => {
      addPurchase({
        userId: user.id,
        productId: item.productId,
        productName: item.name,
        plan: item.plan,
        price: item.price * item.quantity,
        status: 'completed',
        paymentMethod: getPaymentMethodName(paymentMethod)
      });
    });

    // Increment sales counter
    incrementSales();

    // Clear cart and show success
    clearCart();
    setIsProcessing(false);
    
    toast.success('Compra realizada com sucesso!');
    navigate('/');
  };

  const getPaymentMethodName = (method: string) => {
    switch (method) {
      case 'credit': return 'Cartão de Crédito';
      case 'debit': return 'Cartão de Débito';
      case 'pix': return 'PIX';
      case 'paypal': return 'PayPal';
      case 'crypto': return 'Criptomoeda';
      default: return 'Cartão de Crédito';
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Finalizar Compra</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Form */}
          <div className="space-y-6">
            {/* Customer Info */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Informações do Cliente</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome Completo</label>
                  <input
                    type="text"
                    value={user.name}
                    disabled
                    className="input-field disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="input-field disabled:opacity-50"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Método de Pagamento</h2>
              
              <div className="space-y-3 mb-6">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="credit"
                    checked={paymentMethod === 'credit'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <CreditCard className="w-5 h-5 text-primary" />
                  <span>Cartão de Crédito</span>
                </label>
                
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="debit"
                    checked={paymentMethod === 'debit'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <CreditCard className="w-5 h-5 text-secondary" />
                  <span>Cartão de Débito</span>
                </label>
                
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="pix"
                    checked={paymentMethod === 'pix'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <Smartphone className="w-5 h-5 text-success" />
                  <span>PIX</span>
                </label>
                
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <DollarSign className="w-5 h-5 text-warning" />
                  <span>PayPal</span>
                </label>
                
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="crypto"
                    checked={paymentMethod === 'crypto'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <Banknote className="w-5 h-5 text-accent" />
                  <span>Criptomoeda</span>
                </label>
              </div>

              {(paymentMethod === 'credit' || paymentMethod === 'debit') && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Número do Cartão
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="input-field"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Validade
                      </label>
                      <input
                        type="text"
                        placeholder="MM/AA"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="input-field"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Nome no Cartão
                    </label>
                    <input
                      type="text"
                      placeholder="João Silva"
                      className="input-field"
                    />
                  </div>
                  
                  {/* API Integration Ready */}
                  <div className="p-3 bg-surface-hover rounded-lg text-sm text-text-secondary">
                    <p>🔧 <strong>Pronto para API:</strong> Este formulário está preparado para integração com processadores de pagamento como Stripe, PagSeguro, Mercado Pago, etc.</p>
                  </div>
                </div>
              )}

              {paymentMethod === 'pix' && (
                <div className="text-center py-6">
                  <div className="w-32 h-32 bg-gradient-to-r from-primary to-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">QR CODE</span>
                  </div>
                  <p className="text-text-secondary text-sm">
                    Escaneie o código QR ou copie a chave PIX para pagar
                  </p>
                  <div className="mt-4 p-3 bg-surface-hover rounded-lg">
                    <p className="text-xs text-text-secondary">
                      Chave PIX: gamestore@pix.com.br
                    </p>
                  </div>
                </div>
              )}
              
              {paymentMethod === 'paypal' && (
                <div className="text-center py-6">
                  <div className="w-32 h-32 bg-warning/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <DollarSign className="w-16 h-16 text-warning" />
                  </div>
                  <p className="text-text-secondary text-sm mb-4">
                    Você será redirecionado para o PayPal para completar o pagamento
                  </p>
                  <div className="p-3 bg-surface-hover rounded-lg text-sm text-text-secondary">
                    <p>🔧 <strong>API Ready:</strong> Integração com PayPal SDK preparada</p>
                  </div>
                </div>
              )}
              
              {paymentMethod === 'crypto' && (
                <div className="text-center py-6">
                  <div className="w-32 h-32 bg-accent/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <Banknote className="w-16 h-16 text-accent" />
                  </div>
                  <p className="text-text-secondary text-sm mb-4">
                    Aceitos: Bitcoin, Ethereum, USDT
                  </p>
                  <div className="space-y-2 text-sm">
                    <p><strong>BTC:</strong> bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</p>
                    <p><strong>ETH:</strong> 0x742d35Cc6634C0532925a3b8D4C9db4C</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="card sticky top-8">
              <h2 className="text-xl font-semibold mb-4">Resumo do Pedido</h2>
              
              {/* Items */}
              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-text-secondary">
                        {item.plan} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-medium">
                      R$ {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="border-t border-border pt-4 mb-6">
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span className="text-primary">R$ {total.toFixed(2)}</span>
                </div>
              </div>

              {/* Security Features */}
              <div className="space-y-3 mb-6 p-4 bg-surface-hover rounded-lg">
                <div className="flex items-center space-x-2 text-sm">
                  <Shield className="w-4 h-4 text-success" />
                  <span>Pagamento 100% seguro</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Clock className="w-4 h-4 text-success" />
                  <span>Entrega instantânea</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center space-x-2">
                    <div className="spinner"></div>
                    <span>Processando...</span>
                  </span>
                ) : (
                  `Pagar R$ ${total.toFixed(2)}`
                )}
              </button>

              <p className="text-xs text-text-secondary text-center mt-4">
                Ao finalizar a compra, você concorda com nossos Termos de Uso
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;