"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Minus,
  Plus,
  MapPin,
  Truck,
  ShoppingCart,
  X,
  Trash2,
} from "lucide-react";
import Button from "@/component/ui/Button";
import { useParams } from "next/navigation";
import { accessoryDetails } from "@/component/lib/accessoryData";

interface CartItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  updateQuantity: (id: string, newQuantity: number) => void;
  removeItem: (id: string) => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  cartItems,
  updateQuantity,
  removeItem,
}) => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Your Cart</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-60 text-gray-500 text-center">
              <ShoppingCart size={48} className="mb-3" />
              <p className="text-lg font-medium">Your cart is empty</p>
              <p className="text-sm text-gray-400">
                Add some items to begin shopping
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 border border-gray-200 rounded-lg"
                >
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">₹{item.price}</p>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            Math.max(1, item.quantity - 1)
                          )
                        }
                        className="w-7 h-7 text-black border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 text-gray-600"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm text-black font-medium w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="w-7 h-7 text-black border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 text-gray-600"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-red-500 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                    <p className="text-sm font-semibold text-gray-800">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-700">
                  Subtotal (
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                  items)
                </span>
                <span className="text-gray-900">
                  ₹{subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin size={12} />
                <span>Available at DIEV Experience Zones</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={12} />
                <span>Fast delivery across India</span>
              </div>
            </div>

            <Button variant="primary" size="lg" className="w-full rounded">
              Proceed to Checkout
            </Button>
          </div>
        )}
      </div>
    </>
  );
};

export default function AccessoryDetailPage() {
  const [quantity, setQuantity] = useState<number>(1);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const params = useParams();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;
  const accessory = accessoryDetails.find((item) => item.slug === slug);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cartItems');
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart) as CartItem[];
        setCartItems(parsedCart);
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
      } catch (error) {
        console.error('Error saving cart to localStorage:', error);
      }
    }
  }, [cartItems, isLoaded]);

  const updateQuantity = (id: string, newQuantity: number): void => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: string): void => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const addToCart = (): void => {
    if (!accessory) return;

    const accessoryId = String(accessory.id);
    const existingItem = cartItems.find((item) => item.id === accessoryId);

    if (existingItem) {
      updateQuantity(accessoryId, existingItem.quantity + quantity);
    } else {
      const newItem: CartItem = {
        id: accessoryId,
        name: accessory.name,
        price: Number(accessory.price),
        quantity: quantity,
        image: accessory.productImages[0],
      };
      setCartItems((prevItems) => [...prevItems, newItem]);
    }

    setIsCartOpen(true);
  };

  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (!accessory) {
    return (
      <div className="py-20 text-center text-gray-500">
        Accessory not found
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <nav className="text-sm text-gray-500 mb-6 overflow-x-hidden whitespace-nowrap scrollbar-hide flex justify-between">
          <div>
            <ol className="flex space-x-1 lg:space-x-2">
              <li>
                <Link href="/" className="hover:underline text-gray-600">
                  Home
                </Link>
                <span className="mx-1">/</span>
              </li>
              <li>
                <Link
                  href="/accessoryStore"
                  className="hover:underline text-gray-600"
                >
                  Accessory
                </Link>
                <span className="mx-1">/</span>
              </li>
              <li className="text-gray-900 font-medium truncate max-w-[200px] lg:max-w-none">
                {accessory.name}
              </li>
            </ol>
          </div>
          <div className="relative">
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 rounded-full transition-colors relative"
            >
              <ShoppingCart className="text-black" size={28} />
              {totalQty > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalQty}
                </span>
              )}
            </button>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="hidden lg:block col-span-1">
            <div className="sticky top-20 flex flex-col gap-3">
              {accessory.productImages.map((img, index) => (
                <div
                  key={index}
                  className="w-20 h-20 border border-gray-200 rounded overflow-hidden"
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-6">
            <div className="hidden lg:block overflow-y-auto pr-2 space-y-6">
              {accessory.productImages.map((img, index) => (
                <div key={index} className="rounded-lg overflow-hidden shadow">
                  <Image
                    src={img}
                    alt={`Product View ${index + 1}`}
                    width={600}
                    height={400}
                    className="object-cover w-full"
                  />
                </div>
              ))}
            </div>

            <div className="lg:hidden flex overflow-x-auto space-x-4 snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4">
              {accessory.productImages.map((img, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 snap-center rounded-lg overflow-hidden bg-gray-100 shadow"
                >
                  <Image
                    src={img}
                    alt={`Product View ${index + 1}`}
                    width={400}
                    height={300}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="col-span-5 lg:sticky top-20 self-start space-y-3">
            <h1 className="text-3xl font-bold text-gray-900">
              {accessory.name}
            </h1>
            <p className="text-2xl font-bold text-gray-800">
              ₹ {accessory.price.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">(Inclusive of all taxes)</p>

            <ul className="space-y-2 text-gray-700 list-disc ml-5">
              {accessory.features.map((f, i) => (
                <li key={i}>{f.point}</li>
              ))}
            </ul>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-9 h-9 text-black border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100"
                disabled={quantity <= 1}
              >
                <Minus size={16} />
              </button>
              <span className="text-lg text-black font-medium w-6 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-9 h-9 text-black border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100"
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                variant="primary"
                size="lg"
                className="flex-1 w-full rounded"
                onClick={addToCart}
              >
                Add to Cart
              </Button>
            </div>

            <div className="pt-4 space-y-2 text-sm text-gray-700">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5" />
                Available at DIEV Experience Zones
              </div>
              <div className="flex items-start gap-2">
                <Truck size={16} className="mt-0.5" />
                Fast delivery across India
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8 text-center">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {accessory.relatedProducts.map((product) => (
              <Link key={product.id} href={`/accessoryStore/${product.slug}`}>
                <div className="bg-white border rounded-xl overflow-hidden hover:shadow-md transition">
                  <div className="relative aspect-square">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <div className="px-4 pt-3 pb-4">
                    <h3 className="text-base font-semibold text-gray-800 truncate">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-900 font-bold mt-1">
                      ₹{product.price}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
      />
    </div>
  );
}