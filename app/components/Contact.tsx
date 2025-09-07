"use client";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export function Contact() {
   const [formData, setFormData] = useState({
      email: "",
      message: "",
   });

   const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
   ) => {
      setFormData((prev) => ({
         ...prev,
         [e.target.name]: e.target.value,
      }));
   };
   const contactInfo = [
      {
         icon: <Mail className="w-5 h-5" />,
         title: "Email",
         value: "manikgupta254@gmail.com",
         link: "mailto:manikgupta254@gmail.com",
      },
      {
         icon: <Phone className="w-5 h-5" />,
         title: "Phone",
         value: "+91 7006481622",
         link: "tel:7006481622",
      },
      {
         icon: <MapPin className="w-5 h-5" />,
         title: "Location",
         value: "Mohali, Punjab, India",
         link: null,
      },
   ];

   return (
      <section id="contact" className="py-20">
         <div className="container mx-auto px-4">
            <div className="text-center mb-16">
               <Badge variant="outline" className="mb-4">
                  Contact
               </Badge>
               <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Let's Work Together
               </h2>
               <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Have a project in mind or want to discuss opportunities? I'd
                  love to hear from you.
               </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
               {/* Contact Information */}
               <div className="space-y-8">
                  <div>
                     <h3 className="text-xl font-semibold mb-6">
                        Get In Touch
                     </h3>
                     <p className="text-muted-foreground mb-8">
                        I'm always open to discussing new opportunities,
                        creative projects, or potential collaborations. Feel
                        free to reach out through any of the channels below.
                     </p>
                  </div>

                  <div className="space-y-6">
                     {contactInfo.map((info, index) => (
                        <div key={index} className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                              {info.icon}
                           </div>
                           <div>
                              <p className="font-medium">{info.title}</p>
                              {info.link ? (
                                 <a
                                    href={info.link}
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                 >
                                    {info.value}
                                 </a>
                              ) : (
                                 <p className="text-muted-foreground">
                                    {info.value}
                                 </p>
                              )}
                           </div>
                        </div>
                     ))}
                  </div>

                  {/* <div className="pt-8">
                     <p className="text-sm text-muted-foreground">
                        Response time: Usually within 24 hours
                     </p>
                  </div> */}
               </div>

               {/* Contact Form */}
               <Card>
                  <CardHeader>
                     <CardTitle className="hidden">Send Me a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                     <form
                        action="https://formsubmit.co/manikgupta254@gmail.com"
                        method="POST"
                        className="space-y-6"
                     >
                        {/* Required for formsubmit.io to bypass bot check */}
                        <input type="hidden" name="_formsubmit_id" value="" />

                        <div className="grid md:grid-cols-2 gap-4">
                           <div className="space-y-2">
                              <Label htmlFor="name" className="cursor-pointer">
                                 Name
                              </Label>
                              <Input
                                 id="name"
                                 name="name"
                                 placeholder="Your name"
                                 required
                              />
                           </div>
                           <div className="space-y-2">
                              <Label htmlFor="email" className="cursor-pointer">
                                 Email
                              </Label>
                              <Input
                                 id="email"
                                 name="email"
                                 type="email"
                                 value={formData.email}
                                 onChange={handleChange}
                                 placeholder="your.email@example.com"
                                 required
                              />
                           </div>
                        </div>

                        <div className="space-y-2">
                           <Label htmlFor="message" className="cursor-pointer">
                              Message
                           </Label>
                           <Textarea
                              id="message"
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              placeholder="Tell me about your project..."
                              className="min-h-32"
                              required
                           />
                        </div>

                        <Button
                           type="submit"
                           className="w-full flex items-center gap-2"
                        >
                           <Send size={16} />
                           Send Message
                        </Button>
                     </form>
                  </CardContent>
               </Card>
            </div>
         </div>
      </section>
   );
}
