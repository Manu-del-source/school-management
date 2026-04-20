import React, { useState } from 'react';
import axios from 'axios';
import { ShieldCheck, CreditCard, Smartphone, Landmark, ArrowLeft, Lock, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

interface PaymentGatewayProps {
  amount: number;
  onBack: () => void;
  onSuccess: () => void;
}

const PaymentGateway: React.FC<PaymentGatewayProps> = ({ amount, onBack, onSuccess }) => {
  const [method, setMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState('input'); // input, processing, success
  const [error, setError] = useState('');

  const API_URL = 'http://10.226.41.22:5000/api/transactions';

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setStep('processing');
    setError('');
    
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/pay`, {
        amount: amount,
        type: method === 'm-pesa' ? 'Mobile Money' : 'Card Payment'
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setStep('success');
    } catch (err: any) {
      setError('Transaction failed. Please try again.');
      setStep('input');
    } finally {
      setIsProcessing(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-10 text-center animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Payment Successful!</h2>
        <p className="text-gray-500 mt-2 font-medium">Your fee balance has been updated. A receipt has been sent to your registered email.</p>
        
        <div className="mt-8 p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400 font-bold uppercase">Amount Paid</span>
            <span className="font-black text-gray-800">KSh {amount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400 font-bold uppercase">Transaction ID</span>
            <span className="font-black text-complex-teal">TXN-{Date.now().toString().slice(-6)}</span>
          </div>
        </div>

        <button 
          onClick={onSuccess}
          className="mt-8 w-full py-4 bg-complex-dark text-white rounded-xl font-black hover:opacity-90 transition-all shadow-xl"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="p-2 hover:bg-gray-200 bg-gray-100 rounded-full transition-colors text-gray-600">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Secure Checkout</h1>
          <p className="text-gray-500 font-medium">Processing payment for <span className="text-complex-teal font-black italic underline decoration-complex-coral">Complex Academic Fees</span></p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-2xl border border-red-100 font-bold flex items-center">
          <AlertCircle className="mr-2" size={20} />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <ShieldCheck className="mr-2 text-complex-teal" size={24} />
              Select Payment Method
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <MethodCard id="card" active={method === 'card'} onClick={() => setMethod('card')} icon={<CreditCard />} label="Credit Card" />
              <MethodCard id="m-pesa" active={method === 'm-pesa'} onClick={() => setMethod('m-pesa')} icon={<Smartphone />} label="M-Pesa / Mobile" />
              <MethodCard id="bank" active={method === 'bank'} onClick={() => setMethod('bank')} icon={<Landmark />} label="Bank Transfer" />
            </div>

            <form onSubmit={handlePay} className="mt-10 space-y-6">
              {method === 'card' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="space-y-1.5"><label className="text-sm font-bold text-gray-700">Cardholder Name</label><input type="text" placeholder="Full Name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-complex-teal font-medium" required /></div>
                  <div className="space-y-1.5"><label className="text-sm font-bold text-gray-700">Card Number</label><input type="text" placeholder="**** **** **** 4412" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-complex-teal font-medium pl-4" required /></div>
                </div>
              )}

              {method === 'm-pesa' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="space-y-1.5"><label className="text-sm font-bold text-gray-700">Mobile Number</label><input type="tel" placeholder="+254 7XX XXX XXX" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-complex-teal font-medium" required /></div>
                </div>
              )}

              <button 
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-complex-teal text-white rounded-2xl font-black text-lg shadow-xl shadow-complex-teal/20 hover:opacity-90 flex items-center justify-center space-x-3 transition-all active:scale-[0.98] disabled:opacity-50"
              >
                {isProcessing ? <Loader2 className="animate-spin" size={24} /> : <span>Pay KSh {amount.toLocaleString()} Now</span>}
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-complex-dark text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <h3 className="text-xl font-bold mb-6 relative z-10">Payment Summary</h3>
            <div className="space-y-4 relative z-10 text-sm">
                <div className="flex justify-between font-medium"><span className="text-gray-400">Fee Category</span><span>Tuition (Term 1)</span></div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                    <span className="text-lg font-bold">Due Amount</span>
                    <span className="text-2xl font-black text-complex-coral">KSh {amount.toLocaleString()}</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MethodCard = ({ id, active, onClick, icon, label }: any) => (
    <button onClick={onClick} className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center justify-center space-y-3 group ${active ? 'border-complex-teal bg-teal-50/50 shadow-inner' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
        <div className={`p-3 rounded-xl transition-colors ${active ? 'bg-complex-teal text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'}`}>{React.cloneElement(icon, { size: 24 })}</div>
        <span className={`text-xs font-black uppercase tracking-widest ${active ? 'text-complex-teal' : 'text-gray-400'}`}>{label}</span>
    </button>
);

export default PaymentGateway;
