import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus, X } from 'lucide-react';
import { formatNaira } from '../data/collection';
import type { BagItem } from '../types';
import { EDITORIAL_EASE, SAANS, SOHNE_BREIT } from './MabelChrome';
import { EMBROIDERY_FEE_NAIRA } from './ProductDetailPage';

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [recipientName, setRecipientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [orderRef, setOrderRef] = useState('MB-1115');
  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const itemUnitPrice = (item: BagItem) =>
    item.garment.priceNaira + (item.embroideryText ? EMBROIDERY_FEE_NAIRA : 0);

  const subtotal = items.reduce((sum, item) => sum + itemUnitPrice(item) * item.quantity, 0);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const previousFocus = document.activeElement as HTMLElement | null;
    window.requestAnimationFrame(() => closeBtnRef.current?.focus());
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen && step === 'confirmed') {
      setStep('bag');
    }
  }, [isOpen, step]);

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderRef(`MB-${randomCode}`);
    onClearBag();
    setStep('confirmed');
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="bag-backdrop"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#0F1D3D]/28"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <motion.aside
            initial={shouldReduceMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-[440px] flex-col bg-[#FFFFFF] text-[#141923] shadow-2xl"
            style={{ fontFamily: SAANS, fontWeight: 500 }}
          >
            <div className="flex h-16 items-center justify-between px-6">
              <span
                className="text-[20px] leading-none tracking-[-0.02em] text-[#141923]"
                style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
              >
                {step === 'checkout'
                  ? 'Order Details'
                  : step === 'confirmed'
                    ? 'Order Confirmed'
                    : 'Bag'}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#5F6672] transition-colors hover:bg-[#F5F6F8] hover:text-[#141923] cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            {step === 'confirmed' ? (
              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="my-auto">
                  <div className="text-[12px] tabular-nums text-[#5F6672]">
                    Order #{orderRef}
                  </div>
                  <h3
                    className="mt-2 text-[26px] leading-tight tracking-[-0.02em] text-[#141923]"
                    style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
                  >
                    Thank you{recipientName ? `, ${recipientName}` : ''}.
                  </h3>
                  <p className="mt-3 text-[13px] leading-[1.7] text-[#5F6672]">
                    Your Mabel pieces are reserved at our Lagos studio and being prepared for
                    dispatch.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setStep('bag');
                    onClose();
                  }}
                  className="inline-flex h-[42px] w-full items-center justify-center rounded-full bg-[#0F1D3D] px-6 text-[12.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
                >
                  Return to Shop
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <p className="text-[13.5px] text-[#141923]">Your bag is empty.</p>
                <p className="mt-1.5 text-[12.5px] text-[#5F6672]">
                  Complimentary delivery in Lagos on all orders.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 inline-flex h-[38px] items-center justify-center rounded-full bg-[#0F1D3D] px-6 text-[12.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
                >
                  Browse Collection
                </button>
              </div>
            ) : step === 'checkout' ? (
              <form
                onSubmit={handleConfirmOrder}
                className="flex flex-1 flex-col justify-between overflow-y-auto p-6"
              >
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="recipient-name"
                      className="block text-[12px] text-[#5F6672]"
                    >
                      Full Name
                    </label>
                    <input
                      id="recipient-name"
                      type="text"
                      required
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Dr. Adaeze Okafor"
                      className="mt-1.5 h-[40px] w-full rounded-[8px] bg-[#F5F6F8] px-3.5 text-[13px] text-[#141923] placeholder:text-[#5F6672]/60 focus:outline-none focus:ring-1 focus:ring-[#0F1D3D]/35"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="recipient-email"
                      className="block text-[12px] text-[#5F6672]"
                    >
                      Email
                    </label>
                    <input
                      id="recipient-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="mt-1.5 h-[40px] w-full rounded-[8px] bg-[#F5F6F8] px-3.5 text-[13px] text-[#141923] placeholder:text-[#5F6672]/60 focus:outline-none focus:ring-1 focus:ring-[#0F1D3D]/35"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="recipient-phone"
                      className="block text-[12px] text-[#5F6672]"
                    >
                      WhatsApp / Phone
                    </label>
                    <input
                      id="recipient-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="mt-1.5 h-[40px] w-full rounded-[8px] bg-[#F5F6F8] px-3.5 text-[13px] text-[#141923] placeholder:text-[#5F6672]/60 focus:outline-none focus:ring-1 focus:ring-[#0F1D3D]/35"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="recipient-address"
                      className="block text-[12px] text-[#5F6672]"
                    >
                      Delivery Address
                    </label>
                    <input
                      id="recipient-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Victoria Island, Lagos"
                      className="mt-1.5 h-[40px] w-full rounded-[8px] bg-[#F5F6F8] px-3.5 text-[13px] text-[#141923] placeholder:text-[#5F6672]/60 focus:outline-none focus:ring-1 focus:ring-[#0F1D3D]/35"
                    />
                  </div>
                </div>

                <div className="mt-8 space-y-3 rounded-[12px] bg-[#F5F6F8] p-5">
                  <div className="flex items-center justify-between text-[13px] tabular-nums">
                    <span className="text-[#5F6672]">Total</span>
                    <span className="text-[#141923]">{formatNaira(subtotal)}</span>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-[42px] w-full items-center justify-center rounded-full bg-[#0F1D3D] px-6 text-[12.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
                  >
                    Confirm Order
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    className="w-full py-1.5 text-[12px] text-[#5F6672] transition-colors hover:text-[#141923] cursor-pointer"
                  >
                    Back to Bag
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto space-y-6 px-6 py-4">
                  {items.map((item) => {
                    const variant = item.garment.availableColors.find(
                      (c) => c.name === item.selectedColor,
                    );
                    const thumb = variant?.modelImage ?? item.garment.modelImage;
                    return (
                      <div key={item.key} className="flex gap-3.5">
                        <div className="h-24 w-[74px] shrink-0 overflow-hidden bg-[#F5F6F8]">
                          <img
                            src={thumb}
                            alt={item.garment.title}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="truncate text-[13px] text-[#141923]">
                                {item.garment.title}
                              </div>
                              <div className="mt-1 text-[11.5px] leading-relaxed text-[#5F6672]">
                                <span>{item.selectedColor}</span>
                                {item.trouserStyle && <span> · {item.trouserStyle}</span>}
                                {item.topSize && item.trouserSize ? (
                                  <span>
                                    {' '}
                                    · Top {item.topSize} / Trouser {item.trouserSize}
                                  </span>
                                ) : item.size ? (
                                  <span> · Size {item.size}</span>
                                ) : null}
                                {item.inseam && <span> · {item.inseam}</span>}
                              </div>
                              {item.embroideryText && (
                                <div className="mt-1 text-[11.5px] text-[#0F1D3D]">
                                  Embroidery: “{item.embroideryText}” ({item.embroideryTone ?? 'Tonal'})
                                </div>
                              )}
                            </div>
                            <span className="shrink-0 text-[12.5px] tabular-nums text-[#141923]">
                              {formatNaira(itemUnitPrice(item) * item.quantity)}
                            </span>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full bg-[#F5F6F8] p-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[#141923] transition-colors hover:bg-[#FFFFFF] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                              </button>
                              <span className="w-7 text-center text-[11.5px] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, 1)}
                                aria-label="Increase quantity"
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[#141923] transition-colors hover:bg-[#FFFFFF] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              className="text-[11.5px] text-[#5F6672] transition-colors hover:text-[#141923] cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-3.5 bg-[#F5F6F8] p-6">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-[#5F6672]">Subtotal</span>
                    <span className="tabular-nums text-[#141923]">{formatNaira(subtotal)}</span>
                  </div>
                  <p className="text-[11.5px] text-[#5F6672]">
                    Complimentary delivery in Lagos · Nationwide dispatch across Nigeria.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="inline-flex h-[42px] w-full items-center justify-center rounded-full bg-[#0F1D3D] px-6 text-[12.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
