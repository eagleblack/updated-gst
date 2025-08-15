import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";

type ContactFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
};

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    serviceRequired: "",
    message: "",
  });

  const { toast } = useToast();

  // Mutation to send form data to PHP endpoint
  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await fetch("https://ashusense.com/website-admin/api/contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded", // PHP $_POST expects URL-encoded
        },
        body: new URLSearchParams(data).toString(),
      });
      return response.json();
    },
    onSuccess: (res) => {
      if (res.status === "success") {
        toast({
          title: "Message Sent!",
          description: "Thank you for contacting us. We'll get back to you soon.",
        });
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          serviceRequired: "",
          message: "",
        });
      } else {
        toast({
          title: "Error",
          description: res.message || "Failed to send message",
          variant: "destructive",
        });
      }
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { firstName, email, phone, serviceRequired, message } = formData;
    if (!firstName || !email || !phone || !serviceRequired || !message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="shadow-lg">
          <CardContent className="p-4">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-2">
              <Input
                placeholder="First Name"
                value={formData.firstName}
                onChange={e => handleInputChange("firstName", e.target.value)}
              />
              <Input
                placeholder="Last Name"
                value={formData.lastName}
                onChange={e => handleInputChange("lastName", e.target.value)}
              />
              <Input
                placeholder="Email"
                type="email"
                value={formData.email}
                onChange={e => handleInputChange("email", e.target.value)}
              />
              <Input
                placeholder="Phone"
                type="tel"
                value={formData.phone}
                onChange={e => handleInputChange("phone", e.target.value)}
              />
              <Select value={formData.serviceRequired} onValueChange={val => handleInputChange("serviceRequired", val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose Service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Company Registration">Company Registration</SelectItem>
                  <SelectItem value="GST Registration">GST Registration</SelectItem>
                  <SelectItem value="Trademark Registration">Trademark Registration</SelectItem>
                  <SelectItem value="Legal Consultation">Legal Consultation</SelectItem>
                  <SelectItem value="Tax Services">Tax Services</SelectItem>
                  <SelectItem value="Other Services">Other Services</SelectItem>
                </SelectContent>
              </Select>
              <Textarea
                placeholder="Message"
                value={formData.message}
                onChange={e => handleInputChange("message", e.target.value)}
              />
              <Button type="submit" disabled={contactMutation.isPending}>
                {contactMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
