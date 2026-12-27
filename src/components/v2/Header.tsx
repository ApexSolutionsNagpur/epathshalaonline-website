"use client"
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, ChevronDown, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import DemoClassModal from './DemoClassModal';
import { ScrollProgressBar } from '@/components/ui/MotionPrimitives';

const Header = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [activeSubMenu, setActiveSubMenu] = React.useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);

  React.useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (pathname === '/survey-form-2026') {
    return null;
  }

  const isSportsShala = pathname === '/sportsshala';
  const isAIRoboticsShala = pathname === '/airoboticsshala';
  const isArtShala = pathname === '/artshala';
  const isDanceShala = pathname === '/danceshala';


  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Academics', href: '/academics' },
    {
      name: 'Programs',
      href: '#',
      subItems: [
        { name: 'AI RoboticsShala', href: '/airoboticsshala', desc: 'AI, Coding & Robotics' },
        { name: 'SportsShala', href: '/sportsshala', desc: 'Online Sports & Fitness' },
        { name: 'ArtShala', href: '/artshala', desc: 'Creative Arts & Design' },
        { name: 'DanceShala', href: '/danceshala', desc: 'Classical & Modern Dance' },
      ]
    },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <ScrollProgressBar />
      <header 
      className={`sticky top-0 left-0 w-full z-[100] transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-gray-100/80 py-1'
          : 'bg-white shadow-none py-2'
      }`}
    >

      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/images/logo-cropped.webp"
            alt="ePathshala Logo"
            width={442}
            height={126}
            className="h-10 min-[375px]:h-11 md:h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-6" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isDropdownOpen = openDropdown === link.name;
            const isSubActive = link.subItems?.some(sub => pathname === sub.href);
            return (
            <div
              key={link.name}
              className="relative group [perspective:900px]"
              onMouseEnter={() => link.subItems && setOpenDropdown(link.name)}
              onMouseLeave={() => link.subItems && setOpenDropdown(null)}
            >
              {link.subItems ? (
                <>
                  <button
                    type="button"
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(isDropdownOpen ? null : link.name)}
                    className={`relative flex items-center gap-1.5 py-1.5 text-[#1F2937] font-body font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:text-[#1E5AA8] ${isSubActive ? 'text-[#1E5AA8]' : ''}`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-[#1E5AA8]' : ''}`} />
                    <span className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#1E5AA8] transition-transform duration-300 origin-left ${isSubActive || isDropdownOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                  </button>
                  {/* 3D Perspective Floating Dropdown */}
                  <div
                    className={`absolute top-full left-0 pt-3 w-64 z-50 transition-all duration-300 ease-out origin-top ${isDropdownOpen ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'}`}
                    style={{
                      transform: isDropdownOpen
                        ? 'rotateX(0deg) translateY(0px) translateZ(0px)'
                        : 'rotateX(-10deg) translateY(-8px) translateZ(-16px)',
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-100/90 p-2">
                      {link.subItems.map((subItem, idx) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          onClick={() => setOpenDropdown(null)}
                          className={`block px-3.5 py-2.5 rounded-xl transition-all duration-200 hover:translate-x-1 ${pathname === subItem.href ? 'text-[#1E5AA8] bg-blue-50/80' : 'text-[#1F2937] hover:bg-gray-50/90'}`}
                          style={{
                            opacity: isDropdownOpen ? 1 : 0,
                            transform: isDropdownOpen ? 'translateY(0px)' : 'translateY(6px)',
                            transitionDelay: isDropdownOpen ? `${idx * 40}ms` : '0ms',
                          }}
                        >
                          <div className="text-sm font-semibold">{subItem.name}</div>
                          {'desc' in subItem && subItem.desc && (
                            <div className="text-xs text-gray-500 mt-0.5">{subItem.desc}</div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  href={link.href}
                  className={`relative inline-block py-1.5 text-[#1F2937] font-body font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${isSportsShala ? 'hover:text-[#95C11F]' : isArtShala ? 'hover:text-[#ff4f87]' : isAIRoboticsShala ? 'hover:text-[#0D6EFD]' : isDanceShala ? 'hover:text-[#FF7A00]' : 'hover:text-[#1E5AA8]'
                    } ${pathname === link.href
                      ? (isSportsShala ? 'text-[#95C11F]' : isArtShala ? 'text-[#ff4f87]' : isAIRoboticsShala ? 'text-[#0D6EFD]' : isDanceShala ? 'text-[#FF7A00]' : 'text-[#1E5AA8]')
                      : ''
                    }`}
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full transition-transform duration-300 origin-left ${isSportsShala ? 'bg-[#95C11F]' : isArtShala ? 'bg-[#ff4f87]' : isAIRoboticsShala ? 'bg-[#0D6EFD]' : isDanceShala ? 'bg-[#FF7A00]' : 'bg-[#1E5AA8]'} ${pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </Link>
              )}
            </div>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex flex-col items-end">
            <div className={`flex items-center gap-2 ${isSportsShala ? 'text-[#062B5B]' : isArtShala ? 'text-[#ff4f87]' : isAIRoboticsShala ? 'text-[#0D6EFD]' : isDanceShala ? 'text-[#FF7A00]' : 'text-[#1E5AA8]'}`}>

              <Phone size={16} />
              <span className="font-body font-bold text-sm tracking-tight">+91 7887889306</span>
            </div>
            <span className="text-[10px] text-gray-500 font-medium">Call / WhatsApp</span>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className={`font-body font-bold py-2.5 px-6 rounded-full shadow-lg hover:scale-105 transition-all duration-300 ${isSportsShala
              ? 'bg-[#95C11F] hover:bg-[#84ac1b] text-white'
              : isArtShala
                ? 'bg-[#ff4f87] hover:bg-[#e64479] text-white'
                : isAIRoboticsShala
                  ? 'bg-[#0D6EFD] hover:bg-[#0047CC] text-white'
                  : isDanceShala
                    ? 'bg-[#FF7A00] hover:bg-[#e66e00] text-white'
                    : 'bg-[#FFC107] hover:bg-[#E0A800] text-[#1F2937]'
              }`}

          >
            ENROLL NOW
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="xl:hidden flex items-center">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-2 text-[#1F2937] hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </div>
    </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 h-[100dvh] z-[200] bg-white transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          } xl:hidden overflow-y-auto`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <Link href="/" onClick={() => setIsMenuOpen(false)}>
              <Image
                src="/images/logo-cropped.webp"
                alt="ePathshala Logo"
                width={442}
                height={126}
                className="h-10 min-[375px]:h-11 sm:h-12 w-auto object-contain"
                priority
              />
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg shrink-0"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          <nav className="space-y-4">
            {navLinks.map((link) => (
              <div key={link.name} className="border-b border-gray-100 pb-4">
                {link.subItems ? (
                  <div>
                    <button
                      onClick={() => setActiveSubMenu(activeSubMenu === link.name ? null : link.name)}
                      className="flex items-center justify-between w-full text-lg font-bold text-[#1F2937]"
                    >
                      {link.name}
                      <ChevronDown
                        size={20}
                        className={`transition-transform duration-300 ${activeSubMenu === link.name ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <div className={`mt-4 space-y-3 pl-4 overflow-hidden transition-all duration-300 ${activeSubMenu === link.name ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                      {link.subItems.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="block text-gray-600 font-medium hover:text-[#1E5AA8]"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-lg font-bold text-[#1F2937] hover:text-[#1E5AA8]"
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
              <div className="bg-[#1E5AA8] p-3 rounded-xl text-white">
                <Phone size={24} />
              </div>
              <div>
                <div className="text-sm text-gray-500 font-medium">Call / WhatsApp</div>
                <div className="text-lg font-bold text-[#1F2937]">+91 7887889306</div>
              </div>
            </div>

            <button
              onClick={() => {
                setIsMenuOpen(false);
                setIsModalOpen(true);
              }}
              className="w-full bg-[#FFC107] text-[#1F2937] font-extrabold py-5 rounded-2xl shadow-lg uppercase tracking-wider"
            >
              ENROLL NOW
            </button>
          </div>
        </div>
      </div>

      <DemoClassModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Header;
