"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import {
  Menu,
  X,
  Calendar,
  Users,
  BedDouble,
  Utensils,
  Wifi,
  Wind,
  Car,
  Coffee,
  MapPin,
  Phone,
  Mail,
  Check,
  Star,
  Clock,
  ShieldCheck,
  Bath,
  ChefHat,
  MessageCircle,
  ExternalLink,
  Trees,
  Sparkles,
  Camera,
} from "lucide-react";

type Room = {
  id: string;
  name: string;
  subtitle: string;
  priceLkr: number;
  maxGuests: number;
  beds: string;
  units: number;
  image: string;
  amenities: string[];
  description: string;
};

const WHATSAPP_NUMBER = "94767406735";
const PRIMARY_PHONE_DISPLAY = "076 740 6735";
const SECONDARY_PHONE_DISPLAY = "077 933 6151";
const EMAIL = "saltroadinn128@gmail.com";
const ADDRESS = "159, New Galle Road, Paranakade, Weligama, 81700, Sri Lanka";

const FACEBOOK_URL = "https://www.facebook.com/share/1KAiqE6VY7/";
const INSTAGRAM_URL = "https://www.instagram.com/saltroadinn?dmpr=MWRlcmV1d29rZDNqcQ==";

const ROOMS: Room[] = [
  {
    id: "family-room",
    name: "Family Room",
    subtitle: "Spacious Suite with Kitchen & Private Bathroom",
    priceLkr: 25000,
    maxGuests: 3,
    beds: "1 Double Bed & 1 Single Bed",
    units: 1,
    image: "/images/family-room.jpg",
    amenities: [
      "1 Double Bed & 1 Single Bed",
      "Private Bathroom",
      "Kitchen Facilities",
      "Air Conditioning",
      "Free High-Speed WiFi",
      "Breakfast Included",
      "Dining Area",
    ],
    description:
      "Ideal for families or small groups traveling together. Features one comfortable double bed and one single bed, private attached bathroom, kitchen access, air conditioning, and complimentary daily breakfast.",
  },
  {
    id: "double-room",
    name: "Deluxe Double Room",
    subtitle: "Cozy Coastal Retreat with Kitchen & Bathroom",
    priceLkr: 18000,
    maxGuests: 2,
    beds: "1 Double Bed",
    units: 2,
    image: "/images/double-room.jpg",
    amenities: [
      "Sleeps up to 2 Guests",
      "Private Bathroom",
      "Kitchen Access",
      "Air Conditioning",
      "Free High-Speed WiFi",
      "Breakfast Included",
      "Garden & Coastal Breeze",
    ],
    description:
      "Designed for couples and solo travelers seeking comfort steps away from Weligama town and beaches. Includes a comfortable double bed, private bathroom, kitchen amenities, AC, and fresh morning breakfast.",
  },
];

const GALLERY_PHOTOS = [
  { src: "/images/hero.jpg", label: "Saltroad Inn Exterior & Garden" },
  { src: "/images/view-1.jpg", label: "Ocean & Sunset Views Nearby" },
  { src: "/images/family-room.jpg", label: "Family Room (Double + Single Bed)" },
  { src: "/images/double-room.jpg", label: "Deluxe Double Room" },
  { src: "/images/restaurant.jpg", label: "Upstairs Restaurant & Dining" },
  { src: "/images/view-2.jpg", label: "Weligama Coastal Scenery" },
];

const NEARBY_PLACES = [
  { name: "Weligama Beach & Surf Point", time: "2–4 min drive / short walk" },
  { name: "Taprobane Island", time: "5 min drive" },
  { name: "Weligama Railway Station", time: "4 min drive" },
  { name: "Mirissa Beach & Coconut Tree Hill", time: "10 min drive" },
  { name: "Midigama Surf Break", time: "8 min drive" },
  { name: "Galle Dutch Fort", time: "35 min drive" },
];

export default function SaltroadInnPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  // Booking Modal State
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Table Reservation Modal State
  const [tableModalOpen, setTableModalOpen] = useState(false);
  const [tableDate, setTableDate] = useState("");
  const [tableTime, setTableTime] = useState("19:30");
  const [tableGuests, setTableGuests] = useState("2");
  const [tableName, setTableName] = useState("");
  const [tablePhone, setTablePhone] = useState("");

  const calculateNights = (): number => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const nights = calculateNights();

  const openBookingForRoom = (room: Room) => {
    setSelectedRoom(room);
    setBookingConfirmed(false);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoom) return;

    const totalCost = selectedRoom.priceLkr * nights;
    const checkInText = checkIn || "Flexible / To confirm";
    const checkOutText = checkOut || "Flexible / To confirm";

    const whatsappText =
      `Hello Saltroad Inn! I would like to reserve a room:%0A%0A` +
      `*Room:* ${selectedRoom.name}%0A` +
      `*Check-in:* ${checkInText}%0A` +
      `*Check-out:* ${checkOutText} (${nights} night${nights > 1 ? "s" : ""})%0A` +
      `*Guests:* ${guests}%0A` +
      `*Estimated Total:* LKR ${totalCost.toLocaleString()} (Pay at Property - Cash)%0A%0A` +
      `*Guest Name:* ${guestName}%0A` +
      `*Phone:* ${guestPhone}%0A` +
      `*Email:* ${guestEmail}%0A` +
      `*Notes:* ${specialRequests || "None"}`;

    setBookingConfirmed(true);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`, "_blank");
  };

  const handleTableBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappText =
      `Hello Saltroad Inn Upstairs Restaurant! I would like to reserve a table:%0A%0A` +
      `*Name:* ${tableName}%0A` +
      `*Phone:* ${tablePhone}%0A` +
      `*Date:* ${tableDate || "Today"}%0A` +
      `*Time:* ${tableTime}%0A` +
      `*Guests:* ${tableGuests}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`, "_blank");
    setTableModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-40 bg-emerald-950/95 backdrop-blur-md border-b border-emerald-800/40 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            {!logoError ? (
              <img
                src="/images/logo.jpg"
                alt="Saltroad Inn Logo"
                onError={() => setLogoError(true)}
                className="w-10 h-10 rounded-full object-cover border border-amber-400/60 bg-stone-100"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center text-amber-300 font-serif font-bold text-lg">
                S
              </div>
            )}
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-white block leading-none">
                SALTROAD INN
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-300">
                Rooms &amp; Dining • Weligama
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-200">
            <a href="#home" className="hover:text-amber-300 transition">Home</a>
            <a href="#rooms" className="hover:text-amber-300 transition">Rooms</a>
            <a href="#gallery" className="hover:text-amber-300 transition">Gallery</a>
            <a href="#restaurant" className="hover:text-amber-300 transition">Restaurant</a>
            <a href="#services" className="hover:text-amber-300 transition">Services</a>
            <a href="#location" className="hover:text-amber-300 transition">Location</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+94767406735"
              className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-emerald-100 hover:text-amber-300 transition"
            >
              <Phone className="w-3.5 h-3.5 text-amber-300" />
              {PRIMARY_PHONE_DISPLAY}
            </a>
            <a
              href="#rooms"
              className="hidden sm:inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold text-xs sm:text-sm px-4 py-2 rounded-full transition shadow-sm"
            >
              Book Now
            </a>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-emerald-900 transition"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
          <div className="w-72 bg-stone-950 text-white h-full p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-6">
                <span className="font-serif text-lg font-bold text-amber-300">SALTROAD INN</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-stone-800"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col gap-4 text-base font-medium">
                {[
                  { label: "Home", href: "#home" },
                  { label: "Rooms & Rates", href: "#rooms" },
                  { label: "Photos & Views", href: "#gallery" },
                  { label: "Upstairs Restaurant", href: "#restaurant" },
                  { label: "Our Services", href: "#services" },
                  { label: "Location & Nearby", href: "#location" },
                  { label: "Policies & Contact", href: "#policies" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 border-b border-stone-900 hover:text-amber-300 transition"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="space-y-3 pt-6 border-t border-stone-800">
              <div className="flex gap-2">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-stone-900 text-stone-200 text-xs font-semibold py-2.5 rounded-lg border border-stone-800"
                >
                  Facebook
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-stone-900 text-stone-200 text-xs font-semibold py-2.5 rounded-lg border border-stone-800"
                >
                  Instagram
                </a>
              </div>
              <a
                href="#rooms"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full block text-center bg-amber-400 text-emerald-950 font-bold py-3 rounded-xl"
              >
                BOOK NOW
              </a>
              <p className="text-xs text-stone-400 text-center">Hotline: {PRIMARY_PHONE_DISPLAY}</p>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section
        id="home"
        className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white overflow-hidden"
      >
        <img
          src="/images/hero.jpg"
          alt="Saltroad Inn Villa in Weligama"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/55 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-amber-400/15 border border-amber-300/30 text-amber-200 px-3.5 py-1.5 rounded-full text-xs font-medium mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                Weligama, Southern Coast • Sri Lanka
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5">
                Welcome to Saltroad Inn — Coastal Stay &amp; Upstairs Dining
              </h1>
              <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed mb-8">
                Discover comfortable coastal living in Weligama. Our villa features a spacious Family
                Room and two cozy Double Rooms with kitchen access, private bathrooms, complimentary
                morning breakfast, and an upstairs restaurant — just minutes from the beach.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#rooms"
                  className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-6 py-3.5 rounded-xl transition shadow-lg"
                >
                  <BedDouble className="w-5 h-5" />
                  Explore Rooms
                </a>
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-6 py-3.5 rounded-xl backdrop-blur-sm transition"
                >
                  <Camera className="w-5 h-5 text-amber-300" />
                  Photos &amp; Views
                </a>
              </div>
            </div>

            {/* Featured Brand Emblem Card */}
            {!logoError && (
              <div className="hidden lg:flex flex-col items-center bg-stone-50/95 text-stone-900 p-6 rounded-3xl shadow-2xl border border-amber-300/40 max-w-xs shrink-0">
                <img
                  src="/images/logo.jpg"
                  alt="Saltroad Inn Rooms and Dining"
                  className="w-44 h-44 object-contain rounded-2xl"
                />
                <span className="mt-3 text-xs font-bold uppercase tracking-widest text-emerald-900">
                  159 New Galle Road • Weligama
                </span>
              </div>
            )}
          </div>

          {/* Live Availability & Quick Search Bar */}
          <div className="bg-white text-stone-900 rounded-2xl shadow-2xl p-4 sm:p-6 border border-stone-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  Check-in Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-emerald-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  Check-out Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-emerald-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                  Guests
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-emerald-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="1">1 Adult</option>
                    <option value="2">2 Adults</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests (Family)</option>
                  </select>
                </div>
              </div>

              <a
                href="#rooms"
                className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-bold py-3 px-5 rounded-xl text-center transition shadow-md flex items-center justify-center gap-2 text-sm"
              >
                Check Availability ({nights} Night{nights > 1 ? "s" : ""})
              </a>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-emerald-800 font-medium">
              <span className="inline-flex items-center gap-1">
                <Check className="w-4 h-4 text-emerald-600" /> Best Direct Rate — Zero Booking Commission
              </span>
              <span className="inline-flex items-center gap-1">
                <Check className="w-4 h-4 text-emerald-600" /> Pay at Property (Cash)
              </span>
              <span className="inline-flex items-center gap-1">
                <Check className="w-4 h-4 text-emerald-600" /> Breakfast Included
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
            Comfortable Accommodations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
            Our Rooms &amp; Suites
          </h2>
          <p className="text-stone-600 mt-3 text-sm sm:text-base">
            Book individually for families, couples, or solo travelers. Every stay includes private
            bathroom access, kitchen amenities, and daily morning breakfast.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {ROOMS.map((room) => {
            const estimatedTotal = room.priceLkr * nights;
            return (
              <div
                key={room.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-stone-200 flex flex-col justify-between hover:shadow-xl transition"
              >
                <div>
                  <div className="relative h-64 sm:h-72 bg-gradient-to-br from-emerald-900 to-teal-800">
                    <img
                      src={room.image}
                      alt={room.name}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-emerald-950 text-xs font-bold px-3 py-1.5 rounded-full shadow">
                      {room.units} {room.units === 1 ? "Unit Available" : "Rooms Available"}
                    </div>
                    <div className="absolute bottom-4 right-4 bg-emerald-950/90 text-amber-300 text-xs font-semibold px-3 py-1.5 rounded-full">
                      Breakfast Included
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-stone-900">{room.name}</h3>
                        <p className="text-sm text-emerald-800 font-medium">{room.subtitle}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-stone-900">
                          Rs. {room.priceLkr.toLocaleString()}
                        </span>
                        <span className="block text-xs text-stone-500">per night</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 text-xs font-medium text-stone-700 bg-stone-50 p-3 rounded-xl border border-stone-200 mb-4">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-emerald-700" /> Sleeps {room.maxGuests}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="w-4 h-4 text-emerald-700" /> {room.beds}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Bath className="w-4 h-4 text-emerald-700" /> Private Bathroom
                      </span>
                    </div>

                    <p className="text-sm text-stone-600 leading-relaxed mb-5">{room.description}</p>

                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {room.amenities.map((amenity) => (
                        <div key={amenity} className="flex items-center gap-2 text-xs text-stone-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-stone-500 block">
                      Total for {nights} night{nights > 1 ? "s" : ""} (No prepayment)
                    </span>
                    <span className="text-lg font-bold text-emerald-900">
                      Rs. {estimatedTotal.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => openBookingForRoom(room)}
                    className="bg-emerald-900 hover:bg-emerald-800 text-white font-bold px-6 py-3 rounded-xl transition shadow-md text-sm"
                  >
                    Reserve {room.name}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Villa & Coastal Views Photo Gallery */}
      <section id="gallery" className="py-16 sm:py-20 bg-stone-100 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
              Inside &amp; Surrounding Views
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
              Photos &amp; Coastal Views
            </h2>
            <p className="text-stone-600 mt-2 text-sm sm:text-base">
              Take a look at our cozy rooms, dining space, and the scenic Weligama coastline nearby.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_PHOTOS.map((photo) => (
              <div
                key={photo.src}
                className="group relative h-60 rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-900 to-teal-900 shadow-md border border-stone-200"
              >
                <img
                  src={photo.src}
                  alt={photo.label}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                  <span className="text-white text-xs sm:text-sm font-medium">{photo.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upstairs Restaurant & Dining Experience */}
      <section id="restaurant" className="py-16 sm:py-24 bg-emerald-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-[0.2em] mb-3">
                <ChefHat className="w-4 h-4" /> Upstairs Dining Experience
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
                Saltroad Upstairs Restaurant
              </h2>
              <p className="text-emerald-100/85 text-sm sm:text-base leading-relaxed mb-6">
                Enjoy relaxed upstairs dining above the Weligama breeze. We serve fresh morning
                breakfast for our staying guests along with freshly prepared Sri Lankan rice and
                curry, coastal dishes, and refreshing drinks throughout the day. Open for both villa
                guests and walk-in visitors.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 text-sm text-emerald-100">
                <div className="flex items-center gap-2.5 bg-emerald-900/50 p-3 rounded-xl border border-emerald-800/60">
                  <Check className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Daily Breakfast for Room Guests</span>
                </div>
                <div className="flex items-center gap-2.5 bg-emerald-900/50 p-3 rounded-xl border border-emerald-800/60">
                  <Check className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Authentic Sri Lankan &amp; Coastal Meals</span>
                </div>
                <div className="flex items-center gap-2.5 bg-emerald-900/50 p-3 rounded-xl border border-emerald-800/60">
                  <Check className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Fresh Juices, Tea &amp; Ceylon Coffee</span>
                </div>
                <div className="flex items-center gap-2.5 bg-emerald-900/50 p-3 rounded-xl border border-emerald-800/60">
                  <Check className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Vegetarian &amp; Custom Requests Available</span>
                </div>
              </div>

              <button
                onClick={() => setTableModalOpen(true)}
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-6 py-3.5 rounded-xl transition text-sm shadow-lg"
              >
                <Utensils className="w-4 h-4" />
                Inquire or Reserve a Table Upstairs
              </button>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-800 to-stone-900 border border-emerald-700/50 shadow-2xl flex items-center justify-center">
                <img
                  src="/images/restaurant.jpg"
                  alt="Saltroad Inn Upstairs Restaurant"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-black/65 backdrop-blur-sm rounded-xl p-3.5 text-xs text-stone-200 flex items-center justify-between">
                  <span>Daily Breakfast, Lunch &amp; Dinner</span>
                  <span className="text-amber-300 font-semibold">Upstairs Dining</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services & Amenities Cards */}
      <section id="services" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
            Property Amenities
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
            Our Services &amp; Facilities
          </h2>
          <p className="text-stone-600 mt-3 text-sm sm:text-base">
            Thoughtful comforts for a smooth, relaxing stay on the southern coast.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Wifi,
              title: "Free High-Speed WiFi",
              desc: "Stay connected across all rooms and upstairs dining spaces at no extra cost.",
            },
            {
              icon: Utensils,
              title: "Upstairs Restaurant & Breakfast",
              desc: "Complimentary daily breakfast for room guests plus freshly cooked upstairs meals.",
            },
            {
              icon: Coffee,
              title: "Kitchen & Bathroom Facilities",
              desc: "Kitchen access, dining area, and clean private bathrooms for every stay.",
            },
            {
              icon: Wind,
              title: "Air Conditioned Comfort",
              desc: "Cool, airy rooms equipped with air conditioning and fresh coastal light.",
            },
            {
              icon: Car,
              title: "Free Scooter Parking",
              desc: "Complimentary on-site parking space for scooters and bikes, with nearby street parking.",
            },
            {
              icon: Trees,
              title: "Garden & Coastal Atmosphere",
              desc: "Peaceful villa surroundings just minutes from Weligama beach and surf spots.",
            },
          ].map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">{service.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Location & Nearby Places */}
      <section id="location" className="py-16 sm:py-24 bg-stone-100 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
                  Excellent Location
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
                  Explore Weligama
                </h2>
                <p className="text-sm sm:text-base text-stone-600 mt-3 leading-relaxed">
                  Conveniently situated along New Galle Road in Paranakade, Weligama — close to
                  world-famous beginner surf breaks, beach cafes, and coastal attractions.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-stone-800">{ADDRESS}</span>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=159+New+Galle+Road+Paranakade+Weligama+Sri+Lanka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:text-emerald-600"
                >
                  Open in Google Maps <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-stone-900 mb-4">
                  Nearby Attractions
                </h3>
                <ul className="space-y-3">
                  {NEARBY_PLACES.map((place) => (
                    <li
                      key={place.name}
                      className="flex items-center justify-between text-sm border-b border-stone-100 pb-2 last:border-0 last:pb-0"
                    >
                      <span className="font-medium text-stone-800">{place.name}</span>
                      <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
                        {place.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl overflow-hidden shadow-lg border border-stone-200 bg-white h-96 sm:h-[480px]">
                <iframe
                  title="Saltroad Inn Location Map"
                  src="https://maps.google.com/maps?q=159%20New%20Galle%20Road,%20Weligama,%20Sri%20Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews & House Policies */}
      <section id="policies" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Guest Highlights */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-6">
              Why Guests Love Saltroad Inn
            </h2>
            <div className="space-y-4">
              {[
                {
                  quote:
                    "Clean, spacious family rooms with kitchen access and a delicious local breakfast served upstairs. Great base for surfing in Weligama.",
                  author: "Guest Highlight • Families & Surfers",
                },
                {
                  quote:
                    "Warm Sri Lankan hospitality, convenient New Galle Road access, and freshly prepared coastal meals right upstairs.",
                  author: "Guest Highlight • Coastal Travelers",
                },
              ].map((review, index) => (
                <div key={index} className="bg-stone-50 p-5 rounded-2xl border border-stone-100">
                  <div className="flex gap-1 text-amber-400 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-stone-700 italic mb-2">&ldquo;{review.quote}&rdquo;</p>
                  <span className="text-xs font-semibold text-emerald-800">{review.author}</span>
                </div>
              ))}
            </div>
          </div>

          {/* House Policies */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-6">
              House Rules &amp; Policies
            </h2>
            <div className="space-y-4 text-sm text-stone-700">
              <div className="flex items-start gap-3 pb-3 border-b border-stone-100">
                <Clock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-stone-900">Check-in &amp; Check-out</strong>
                  <span>Check-in: 2:00 PM – 10:00 PM | Check-out: 6:00 AM – 11:00 AM</span>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-3 border-b border-stone-100">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-stone-900">Payment &amp; Cancellation</strong>
                  <span>
                    Pay at Property (Cash). No prepayment needed. Free cancellation up to 24 hours
                    before arrival.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-3 border-b border-stone-100">
                <Users className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-stone-900">Children &amp; Families</strong>
                  <span>Children are welcome. Infants (0–2 years) stay free in existing beds.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-stone-900">Property Guidelines</strong>
                  <span>
                    Non-smoking rooms and shared indoor spaces. No pets or parties/events allowed.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Email, Phone, Facebook & Instagram */}
      <footer className="bg-stone-950 text-stone-300 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              {!logoError && (
                <img
                  src="/images/logo.jpg"
                  alt="Saltroad Inn Logo"
                  className="w-11 h-11 rounded-full object-cover bg-stone-100"
                />
              )}
              <div>
                <h3 className="font-serif text-xl font-bold text-white leading-none">
                  SALTROAD INN
                </h3>
                <span className="text-[11px] text-amber-400 uppercase tracking-widest">
                  Rooms &amp; Dining
                </span>
              </div>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed mb-4">
              Boutique Coastal Villa &amp; Upstairs Restaurant in the heart of Weligama, Sri Lanka.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-stone-900 hover:bg-blue-600 text-stone-200 hover:text-white px-3.5 py-2 rounded-xl text-xs font-semibold transition border border-stone-800"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
                </svg>
                Facebook
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-stone-900 hover:bg-pink-600 text-stone-200 hover:text-white px-3.5 py-2 rounded-xl text-xs font-semibold transition border border-stone-800"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.9 1.45a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
                </svg>
                Instagram
              </a>
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-3">Contact Us</h4>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400" />
              <a href="tel:+94767406735" className="hover:text-white">
                {PRIMARY_PHONE_DISPLAY} (Hotline / WhatsApp)
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-stone-500" />
              <a href="tel:+94779336151" className="hover:text-white">
                {SECONDARY_PHONE_DISPLAY} (Alternative)
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" />
              <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-3">Address</h4>
            <p className="flex items-start gap-2 text-stone-400">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{ADDRESS}</span>
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-stone-800 text-xs text-stone-500 text-center">
          © 2026 Saltroad Inn Weligama. All rights reserved.
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          "Hello Saltroad Inn! I would like to inquire about a room or restaurant table."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 transition hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline text-sm font-bold pr-1">WhatsApp Us</span>
      </a>

      {/* Room Booking Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
              <div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Reserve {selectedRoom.name}
                </h3>
                <p className="text-xs text-emerald-800 font-semibold">
                  Rs. {selectedRoom.priceLkr.toLocaleString()} / night • Pay at Property (Cash)
                </p>
              </div>
              <button
                onClick={() => setSelectedRoom(null)}
                className="p-1.5 rounded-lg hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingConfirmed ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-stone-900">
                  Booking Request Sent!
                </h4>
                <p className="text-sm text-stone-600">
                  Your reservation details have been opened in WhatsApp for instant confirmation
                  with Saltroad Inn ({PRIMARY_PHONE_DISPLAY}).
                </p>
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="bg-emerald-900 text-white font-bold px-6 py-2.5 rounded-xl text-sm"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+94 77 123 4567"
                      className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="guest@email.com"
                      className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Early check-in, vegetarian breakfast, etc."
                    className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm"
                  />
                </div>

                <div className="bg-emerald-50 p-3.5 rounded-xl flex justify-between items-center text-sm">
                  <span className="text-emerald-900 font-medium">
                    Estimated Total ({nights} night{nights > 1 ? "s" : ""})
                  </span>
                  <span className="font-bold text-emerald-950 text-base">
                    Rs. {(selectedRoom.priceLkr * nights).toLocaleString()}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl transition shadow-md text-sm"
                >
                  Confirm Reservation via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Restaurant Table Modal */}
      {tableModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Reserve a Table Upstairs
              </h3>
              <button
                onClick={() => setTableModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleTableBooking} className="space-y-3">
              <input
                type="text"
                required
                value={tableName}
                onChange={(e) => setTableName(e.target.value)}
                placeholder="Your Name *"
                className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm"
              />
              <input
                type="tel"
                required
                value={tablePhone}
                onChange={(e) => setTablePhone(e.target.value)}
                placeholder="Phone / WhatsApp *"
                className="w-full px-3 py-2 border border-stone-300 rounded-xl text-sm"
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="date"
                  value={tableDate}
                  onChange={(e) => setTableDate(e.target.value)}
                  className="px-2 py-2 border border-stone-300 rounded-xl text-xs"
                />
                <input
                  type="time"
                  value={tableTime}
                  onChange={(e) => setTableTime(e.target.value)}
                  className="px-2 py-2 border border-stone-300 rounded-xl text-xs"
                />
                <select
                  value={tableGuests}
                  onChange={(e) => setTableGuests(e.target.value)}
                  className="px-2 py-2 border border-stone-300 rounded-xl text-xs"
                >
                  <option value="2">2 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="6">6+ Guests</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold py-3 rounded-xl text-sm"
              >
                Book Table on WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}