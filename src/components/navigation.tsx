import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Scale, Search } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

// Service data remains the same
const companyRegistrationServices = [
  { title: "Private Limited Company", href: "/services/private-limited-company", description: "Register your company with full legal protection" },
  { title: "LLP Registration", href: "/services/llp-registration", description: "Combine flexibility and liability protection" },
  { title: "One Person Company", href: "/services/one-person-company", description: "Solo entrepreneur business structure" },
  { title: "Section 8 Company", href: "/services/section-8-company", description: "Non-profit organization registration" },
  { title: "Nidhi Company", href: "/services/nidhi-company", description: "Mutual benefit financial company" },
  { title: "Producer Company", href: "/services/producer-company", description: "Agricultural producer collective" },
];

const taxComplianceServices = [
  { title: "GST Registration", href: "/services/gst-registration", description: "Goods and Services Tax registration" },
  { title: "GST Filing", href: "/services/gst-filing", description: "Monthly and quarterly GST returns" },
  { title: "Income Tax Filing", href: "/services/income-tax-filing", description: "Individual and business tax filing" },
  { title: "TDS Return Filing", href: "/services/tds-return-filing", description: "Tax Deducted at Source returns" },
  { title: "ROC Filing", href: "/services/roc-filing", description: "Registrar of Companies compliance" },
];

const licensesServices = [
  { title: "FSSAI Registration", href: "/services/fssai-registration", description: "Food Safety and Standards Authority license" },
  { title: "Import Export Code", href: "/services/import-export-code", description: "International trade license" },
  { title: "Trade License", href: "/services/trade-license", description: "Local business operation permit" },
  { title: "MSME Registration", href: "/services/msme-registration", description: "Micro, Small & Medium Enterprise benefits" },
];

const trademarkServices = [
  { title: "Trademark Registration", href: "/services/trademark-registration", description: "Protect your brand identity" },
  { title: "Trademark Objection Reply", href: "/services/trademark-objection-reply", description: "Respond to trademark objections" },
  { title: "Patent Registration", href: "/services/patent-registration", description: "Protect your innovations" },
  { title: "Copyright Registration", href: "/services/copyright-registration", description: "Protect creative works" },
];

const otherServices = [
  { title: "Accounting & Bookkeeping", href: "/services/accounting-bookkeeping", description: "Professional financial management" },
  { title: "Virtual CFO", href: "/services/virtual-cfo", description: "Part-time Chief Financial Officer services" },
  { title: "Legal Drafting", href: "/services/legal-drafting", description: "Professional legal document preparation" },
  { title: "Business Consultation", href: "/services/business-consultation", description: "Expert business advisory services" },
];

const serviceSections = [
  { title: "Company Registration", services: companyRegistrationServices, testId: "nav-company-registration" },
  { title: "Tax & Compliance", services: taxComplianceServices, testId: "nav-tax-compliance" },
  { title: "Licenses", services: licensesServices, testId: "nav-licenses" },
  { title: "Trademark & IP", services: trademarkServices, testId: "nav-trademark-ip" },
  { title: "Other Services", services: otherServices, testId: "nav-other-services" },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  const isHomePage = location === '/';

  // Handle scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ease-in-out">
      {/* Main Navigation Container */}
      <div className={cn(
        "relative mx-auto mt-2 h-[70px] max-w-[1268px] rounded-[60px] transition-all duration-300 ease-in-out",
        "sm:mx-0 sm:mt-0 sm:w-full sm:max-w-none sm:rounded-none",
        isHomePage
          ? (isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200"
            : "bg-black/10 backdrop-blur-md border border-white/30 shadow-lg")
          : "bg-white shadow-lg border-b border-gray-200"
      )}>
        <nav className="flex h-full items-center px-4 lg:px-6 transition-all duration-300 ease-in-out">
          <div className="flex w-full min-w-0 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="relative z-50 flex flex-shrink-0 items-center" data-testid="logo-link">
              <div className="flex items-center">
                <div className={cn(
                  "mr-2 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full shadow-sm transition-colors duration-300 lg:mr-3 lg:h-10 lg:w-10",
                  isHomePage
                    ? (isScrolled ? "bg-[#F7941D]" : "bg-white/20 backdrop-blur-sm")
                    : "bg-[#F7941D]"
                )}>
                  <Scale className={cn(
                    "h-4 w-4 flex-shrink-0 transition-colors duration-300 lg:h-5 lg:w-5 text-white"
                  )} />
                </div>
                <div className="flex-shrink-0">
                  <h1 className={cn(
                    "whitespace-nowrap text-sm font-bold transition-colors duration-300 lg:text-lg",
                    isHomePage
                      ? (isScrolled ? "text-[#1c2431]" : "text-white")
                      : "text-[#1c2431]"
                  )}>
                    <span className="hidden sm:inline">ASHUSENSE</span>
                    <span className="sm:hidden">ASHU</span>
                    {" "}<span className="text-[#F7941D]">LEGAL</span>
                  </h1>
                </div>
              </div>
            </Link>

            {/* Navigation Menu */}
            <div className="flex flex-shrink-0 items-center space-x-6">
              {/* Desktop menu */}
              <div className="hidden flex-shrink-0 items-center space-x-6 lg:flex">
                <NavigationMenu>
                  <NavigationMenuList className="flex space-x-6">
                    {serviceSections.map((section) => (
                      <NavigationMenuItem key={section.title}>
                        <NavigationMenuTrigger
                          className={cn(
                            "bg-transparent text-sm font-semibold transition-colors duration-300 hover:bg-transparent data-[state=open]:bg-transparent",
                            isHomePage
                              ? (isScrolled
                                ? "text-[#1c2431] hover:text-[#F7941D]"
                                : "text-white hover:text-white/80")
                              : "text-[#1c2431] hover:text-[#F7941D]"
                          )}
                          data-testid={section.testId}>
                          {section.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                            {section.services.map((service) => (
                              <li key={service.href}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    href={service.href}
                                    className={cn(
                                      "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                    )}
                                    data-testid={`nav-link-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                                  >
                                    <div className="text-sm font-medium leading-none">{service.title}</div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                      {service.description}
                                    </p>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </NavigationMenu>
                <div className="flex flex-shrink-0 items-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "transition-colors duration-300",
                      isHomePage
                        ? (isScrolled
                          ? "text-[#1c2431] hover:text-[#F7941D] hover:bg-transparent"
                          : "text-white hover:text-white/80 hover:bg-transparent")
                        : "text-[#1c2431] hover:text-[#F7941D] hover:bg-transparent"
                    )}
                    data-testid="nav-search-button">
                    <Search className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Mobile menu toggle button */}
              <div className="relative z-50 flex-shrink-0 lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className={cn(
                    "h-10 w-10 rounded-full transition-all duration-300",
                    isHomePage
                      ? (isScrolled
                        ? "text-[#1c2431] hover:text-[#F7941D] hover:bg-gray-100"
                        : "text-white hover:text-white/80 hover:bg-white/10")
                      : "text-[#1c2431] hover:text-[#F7941D] hover:bg-gray-100"
                  )}
                  data-testid="mobile-menu-button"
                  aria-label="Toggle mobile menu"
                >
                  {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </div>

              {/* Mobile menu container */}
              <div className={cn(
                "fixed inset-x-0 top-[70px] flex-col bg-white p-4 shadow-lg transition-transform duration-300 lg:hidden",
                mobileMenuOpen ? "transform translate-y-0 opacity-100" : "transform -translate-y-full opacity-0 pointer-events-none"
              )}>
                <NavigationMenu className="w-full">
                  <NavigationMenuList className="flex w-full flex-col items-start space-y-2">
                    {serviceSections.map((section) => (
                      <NavigationMenuItem key={section.title} className="w-full">
                        <NavigationMenuTrigger className="w-full justify-between py-3 text-left text-base font-semibold">
                          {section.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="flex w-full flex-col p-4">
                            {section.services.map((service) => (
                              <li key={service.href}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    href={service.href}
                                    className="block rounded-md py-2 text-sm text-gray-700 hover:bg-gray-100"
                                  >
                                    <div className="font-medium">{service.title}</div>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </NavigationMenu>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}