import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  MessageCircle, X, Send, Building, Handshake, Users, Heart, User, Rocket,
  Shield, FileText, Calculator, Scale, Briefcase, Award, Globe, Zap
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";

// ---------------- Types ----------------
interface ServiceItem {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
  color: string;
}

interface ServiceCategory {
  type: string;
  services: ServiceItem[];
}

interface Message {
  type: "bot" | "user";
  text?: string | JSX.Element;
  options?: string[];
  serviceLinks?: ServiceItem[];
}

// ---------------- Data ----------------
const serviceData: ServiceCategory[] = [
  {
    type: "Registration",
    services: [
      { icon: Building, title: "Private Limited Company Registration", description: "Register your company with full legal protection in just a few days.", href: "/services/private-limited-company", color: "bg-blue-100 text-blue-600" },
      { icon: Handshake, title: "LLP Registration", description: "Combine flexibility and liability protection with an easy LLP setup.", href: "/services/llp-registration", color: "bg-green-100 text-green-600" },
      { icon: Users, title: "Partnership Firm Registration", description: "Register your partnership to give your business a legal edge.", href: "/services/partnership-firm-registration", color: "bg-purple-100 text-purple-600" },
      { icon: Heart, title: "NGO Registration", description: "Turn your vision into action with expert NGO registration support.", href: "/services/ngo-registration", color: "bg-red-100 text-red-600" },
      { icon: User, title: "Sole Proprietorship Registration", description: "Start your solo venture quickly with simple registration.", href: "/services/sole-proprietorship-registration", color: "bg-yellow-100 text-yellow-600" },
      { icon: Rocket, title: "Startup India Registration", description: "Get DPIIT recognition and unlock exclusive startup benefits today.", href: "/services/startup-india-registration", color: "bg-indigo-100 text-indigo-600" },
    ],
  },
  {
    type: "Compliance",
    services: [
      { icon: Shield, title: "ROC Compliance", description: "Ensure your company meets all regulatory requirements and deadlines.", href: "/services/roc-compliance", color: "bg-blue-100 text-blue-600" },
      { icon: FileText, title: "GST Filing", description: "Monthly and quarterly GST returns with expert guidance.", href: "/services/gst-filing", color: "bg-green-100 text-green-600" },
      { icon: Calculator, title: "Income Tax Filing", description: "Individual and business tax filing with maximum deductions.", href: "/services/income-tax-filing", color: "bg-purple-100 text-purple-600" },
      { icon: Scale, title: "Legal Compliance", description: "Comprehensive legal compliance services for businesses.", href: "/services/legal-compliance", color: "bg-red-100 text-red-600" },
      { icon: Briefcase, title: "Corporate Governance", description: "Establish proper corporate governance frameworks.", href: "/services/corporate-governance", color: "bg-yellow-100 text-yellow-600" },
      { icon: Award, title: "Audit Services", description: "Internal and external audit services for compliance.", href: "/services/audit-services", color: "bg-indigo-100 text-indigo-600" },
    ],
  },
  {
    type: "IPR",
    services: [
      { icon: Shield, title: "Trademark Registration", description: "Protect your brand identity with comprehensive trademark services.", href: "/services/trademark-registration", color: "bg-blue-100 text-blue-600" },
      { icon: FileText, title: "Patent Registration", description: "Secure your innovations with expert patent registration.", href: "/services/patent-registration", color: "bg-green-100 text-green-600" },
      { icon: Award, title: "Copyright Registration", description: "Protect your creative works and intellectual property.", href: "/services/copyright-registration", color: "bg-purple-100 text-purple-600" },
      { icon: Scale, title: "Design Registration", description: "Register your unique designs and industrial designs.", href: "/services/design-registration", color: "bg-red-100 text-red-600" },
      { icon: Globe, title: "International IP Protection", description: "Extend your IP protection across international markets.", href: "/services/international-ip", color: "bg-yellow-100 text-yellow-600" },
      { icon: Zap, title: "IP Litigation Support", description: "Expert legal support for IP disputes and enforcement.", href: "/services/ip-litigation", color: "bg-indigo-100 text-indigo-600" },
    ],
  },
  {
    type: "Taxation",
    services: [
      { icon: Calculator, title: "GST Registration", description: "Complete GST registration and compliance services.", href: "/services/gst-registration", color: "bg-blue-100 text-blue-600" },
      { icon: FileText, title: "TDS Return Filing", description: "Timely TDS return filing and compliance management.", href: "/services/tds-return-filing", color: "bg-green-100 text-green-600" },
      { icon: Scale, title: "Tax Planning", description: "Strategic tax planning to minimize your tax liability.", href: "/services/tax-planning", color: "bg-purple-100 text-purple-600" },
      { icon: Shield, title: "Tax Audit", description: "Comprehensive tax audit services for businesses.", href: "/services/tax-audit", color: "bg-red-100 text-red-600" },
      { icon: Briefcase, title: "International Taxation", description: "Expert guidance on international tax matters.", href: "/services/international-taxation", color: "bg-yellow-100 text-yellow-600" },
      { icon: Award, title: "Transfer Pricing", description: "Transfer pricing compliance and documentation.", href: "/services/transfer-pricing", color: "bg-indigo-100 text-indigo-600" },
    ],
  },
  {
    type: "Consultation",
    services: [
      { icon: MessageCircle, title: "Business Consultation", description: "Expert business advice and strategic planning.", href: "/services/business-consultation", color: "bg-blue-100 text-blue-600" },
      { icon: Scale, title: "Legal Consultation", description: "Professional legal advice for your business needs.", href: "/services/legal-consultation", color: "bg-green-100 text-green-600" },
      { icon: Calculator, title: "Financial Consultation", description: "Financial planning and investment advisory services.", href: "/services/financial-consultation", color: "bg-purple-100 text-purple-600" },
      { icon: Shield, title: "Compliance Consultation", description: "Regulatory compliance advice and guidance.", href: "/services/compliance-consultation", color: "bg-red-100 text-red-600" },
      { icon: Briefcase, title: "Startup Consultation", description: "Specialized consultation for startup businesses.", href: "/services/startup-consultation", color: "bg-yellow-100 text-yellow-600" },
      { icon: Award, title: "Corporate Consultation", description: "Comprehensive corporate advisory services.", href: "/services/corporate-consultation", color: "bg-indigo-100 text-indigo-600" },
    ],
  },
];

// ---------------- UI Helpers ----------------
const ChatCard = ({ title, onClick }: { title: string; onClick: () => void }) => (
  <button onClick={onClick} className="w-full text-left">
    <div className="bg-gray-100 text-gray-900 rounded-lg p-3 hover:bg-gray-200 transition-colors">
      <p className="font-semibold">{title}</p>
    </div>
  </button>
);

const ChatLink = ({ href, title }: { href: string; title: string }) => (
  <Link href={href} className="block w-full text-left">
    <div className="bg-blue-50 text-brand-blue rounded-lg p-3 hover:bg-blue-100 transition-colors border border-blue-200">
      <p className="font-medium">{title}</p>
    </div>
  </Link>
);

// ---------------- Main Component ----------------
export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>([]);

  const scrollRef = useRef<HTMLDivElement>(null);

  const initialMessage: Message = {
    type: "bot",
    text: "Hello! I'm here to help you with your legal service needs. Which category of services are you interested in?",
    options: serviceData.map(service => service.type),
  };

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setMessages([initialMessage]);
      setCurrentStep(0);
      setSelectedServices([]);
    }
  };

  const handleSelectCategory = (category: string) => {
    setMessages(prev => [...prev, { type: "user", text: category }]);
    const services = serviceData.find(s => s.type === category)?.services || [];
    setSelectedServices(services);
    setCurrentStep(1);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        type: "bot",
        text: "Great choice! Here are the services we offer in that category. Please select one to learn more.",
        serviceLinks: services,
      }]);
    }, 500);
  };

  const handleSendMessage = () => {
    if (currentStep === 0 && message.trim()) {
      handleSelectCategory(message.trim());
    }
    setMessage("");
  };

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 z-50">
          <Card className="h-full flex flex-col shadow-xl">
            {/* Header */}
            <CardHeader className="bg-brand-blue text-white p-4 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-semibold">ASHUSENSE Support</span>
                </div>
                <Button variant="ghost" size="sm" className="text-white hover:bg-brand-dark-blue p-1" onClick={handleToggle}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>

            {/* Messages */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4" ref={scrollRef}>
              <div className="flex flex-col space-y-4">
                {messages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                    {msg.options ? (
                      <div className="flex flex-col space-y-2 max-w-[80%]">
                        <div className="bg-gray-100 p-3 rounded-lg text-sm">{msg.text}</div>
                        {msg.options.map(option => (
                          <ChatCard key={option} title={option} onClick={() => handleSelectCategory(option)} />
                        ))}
                      </div>
                    ) : msg.serviceLinks ? (
                      <div className="flex flex-col space-y-2 max-w-[80%]">
                        <div className="bg-gray-100 p-3 rounded-lg text-sm">{msg.text}</div>
                        {msg.serviceLinks.map(service => (
                          <ChatLink key={service.href} href={service.href} title={service.title} />
                        ))}
                      </div>
                    ) : (
                      <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${msg.type === "user" ? "bg-brand-blue text-white" : "bg-gray-100 text-gray-900"}`}>
                        {msg.text}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t flex space-x-2">
              <Input
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1"
                disabled={currentStep > 0}
              />
              <Button onClick={handleSendMessage} size="sm" className="bg-brand-blue hover:bg-brand-dark-blue" disabled={currentStep > 0}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button onClick={handleToggle} className="bg-brand-blue hover:bg-brand-dark-blue text-white w-16 h-16 rounded-full shadow-lg">
          {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </Button>
      </div>
    </>
  );
}
