"use client";
import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const themeClasses = {
    backgrounds: [
      { class: "bg-background", description: "Main background color" },
      { class: "bg-card", description: "Card background color" },
      { class: "bg-muted", description: "Muted background" },
      {
        class: "bg-muted/20",
        description: "Light muted background (20% opacity)",
      },
      {
        class: "bg-muted/30",
        description: "Medium muted background (30% opacity)",
      },
      {
        class: "bg-muted/40",
        description: "Dark muted background (40% opacity)",
      },
      {
        class: "bg-muted/50",
        description: "Darker muted background (50% opacity)",
      },
    ],
    text: [
      { class: "text-foreground", description: "Main text color" },
      { class: "text-muted-foreground", description: "Muted text color" },
      { class: "text-xs", description: "Extra small text (12px)" },
      { class: "text-sm", description: "Small text (14px)" },
      { class: "text-lg", description: "Large text (18px)" },
      { class: "text-xl", description: "Extra large text (20px)" },
      { class: "text-2xl", description: "2XL text (24px)" },
    ],
    borders: [
      { class: "border", description: "Default border" },
      { class: "border-t", description: "Top border" },
      { class: "border-b", description: "Bottom border" },
      { class: "border-r", description: "Right border" },
      { class: "border-l", description: "Left border" },
    ],
    spacing: [
      { class: "p-2", description: "Small padding (8px)" },
      { class: "p-4", description: "Medium padding (16px)" },
      { class: "p-6", description: "Large padding (24px)" },
      { class: "px-2", description: "Horizontal small padding" },
      { class: "px-4", description: "Horizontal medium padding" },
      { class: "px-6", description: "Horizontal large padding" },
      { class: "py-3", description: "Vertical medium padding" },
      { class: "py-4", description: "Vertical large padding" },
      { class: "gap-2", description: "Small gap (8px)" },
      { class: "gap-4", description: "Medium gap (16px)" },
      { class: "gap-6", description: "Large gap (24px)" },
    ],
    layout: [
      { class: "grid grid-cols-1", description: "1 column grid" },
      { class: "grid grid-cols-2", description: "2 column grid" },
      { class: "grid grid-cols-3", description: "3 column grid" },
      { class: "grid grid-cols-4", description: "4 column grid" },
      { class: "flex", description: "Flex display" },
      { class: "flex-col", description: "Flex column direction" },
      { class: "flex-1", description: "Flex grow" },
      { class: "justify-start", description: "Justify content start" },
      { class: "justify-between", description: "Justify content between" },
      { class: "items-center", description: "Align items center" },
    ],
    responsive: [
      {
        class: "hidden md:flex",
        description: "Hide on mobile, show on medium+",
      },
      { class: "sm:grid-cols-2", description: "2 columns on small screens+" },
      { class: "lg:grid-cols-3", description: "3 columns on large screens+" },
      { class: "lg:grid-cols-4", description: "4 columns on large screens+" },
    ],
    effects: [
      { class: "rounded-lg", description: "Large border radius" },
      { class: "rounded-full", description: "Full border radius" },
      { class: "absolute", description: "Absolute positioning" },
      { class: "z-50", description: "High z-index" },
    ],
    typography: [
      { class: "font-medium", description: "Medium font weight" },
      { class: "font-semibold", description: "Semi-bold font weight" },
      { class: "font-bold", description: "Bold font weight" },
    ],
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex w-64 flex-col border-r bg-muted/40">
        <div className="p-4 text-lg font-semibold border-b">Navigation</div>
        <nav className="flex flex-col gap-1 p-4">
          <Button variant="ghost" className="justify-start">
            Dashboard
          </Button>
          <Button variant="ghost" className="justify-start">
            Analytics
          </Button>
          <Button variant="ghost" className="justify-start">
            Settings
          </Button>
          <Button variant="ghost" className="justify-start">
            Theme Reference
          </Button>
        </nav>
      </aside>

      {/* Mobile Sidebar (Sheet) */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden absolute left-4 top-4 z-50"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64">
          <div className="p-4 text-lg font-semibold border-b">Menu</div>
          <nav className="flex flex-col gap-1 p-4">
            <Button variant="ghost" className="justify-start">
              Dashboard
            </Button>
            <Button variant="ghost" className="justify-start">
              Analytics
            </Button>
            <Button variant="ghost" className="justify-start">
              Settings
            </Button>
            <Button variant="ghost" className="justify-start">
              Theme Reference
            </Button>
          </nav>
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="border-b bg-card px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold">Dashboard Overview</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Welcome back!
              </span>
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <ScrollArea className="flex-1 p-6">
          <div className="grid gap-6 max-w-6xl mx-auto">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Users
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12,402</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    +12% from last month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Revenue
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$42,128</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    +8% from last month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Sessions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">24,891</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    +18% from last month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Conversion
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3.2%</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    +0.5% from last month
                  </p>
                </CardContent>
              </Card>
            </div>

            <Separator />

            {/* Theme Reference Section */}
            <Card>
              <CardHeader>
                <CardTitle>Theme Classes Reference</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Handy reference of all shadcn/ui theme classes used in this
                  project
                </p>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="backgrounds" className="w-full">
                  <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
                    <TabsTrigger value="backgrounds">Backgrounds</TabsTrigger>
                    <TabsTrigger value="text">Text</TabsTrigger>
                    <TabsTrigger value="borders">Borders</TabsTrigger>
                    <TabsTrigger value="spacing">Spacing</TabsTrigger>
                    <TabsTrigger value="layout">Layout</TabsTrigger>
                    <TabsTrigger value="responsive">Responsive</TabsTrigger>
                    <TabsTrigger value="effects">Effects</TabsTrigger>
                    <TabsTrigger value="typography">Typography</TabsTrigger>
                  </TabsList>

                  {Object.entries(themeClasses).map(([category, classes]) => (
                    <TabsContent
                      key={category}
                      value={category}
                      className="mt-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {classes.map((item, index) => (
                          <div
                            key={index}
                            className="p-3 border rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors"
                          >
                            <code className="text-sm font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                              {item.class}
                            </code>
                            <p className="text-xs text-muted-foreground mt-1">
                              {item.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>

            <Separator />

            {/* Tabs Section */}
            <Card>
              <CardHeader>
                <CardTitle>Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="analytics">Analytics</TabsTrigger>
                    <TabsTrigger value="reports">Reports</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview" className="mt-4">
                    <div className="space-y-2">
                      <p className="text-muted-foreground">
                        Get a comprehensive overview of your business metrics
                        and performance indicators.
                      </p>
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="p-4 bg-muted/50 rounded-lg text-center">
                          <div className="font-semibold">Active Users</div>
                          <div className="text-2xl font-bold mt-2">8,452</div>
                        </div>
                        <div className="p-4 bg-muted/50 rounded-lg text-center">
                          <div className="font-semibold">Bounce Rate</div>
                          <div className="text-2xl font-bold mt-2">42%</div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="analytics" className="mt-4">
                    <p className="text-muted-foreground">
                      Detailed analytics and insights into user behavior and
                      engagement patterns.
                    </p>
                  </TabsContent>
                  <TabsContent value="reports" className="mt-4">
                    <p className="text-muted-foreground">
                      Generate and download comprehensive reports for business
                      analysis.
                    </p>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <Separator />

            {/* Accordion Section */}
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How do I get started?</AccordionTrigger>
                    <AccordionContent>
                      Getting started is easy! Simply navigate to the settings
                      page and configure your preferences. You can customize the
                      dashboard to show the metrics that matter most to your
                      business.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>
                      Can I customize the layout?
                    </AccordionTrigger>
                    <AccordionContent>
                      Yes, the layout is fully customizable. You can rearrange
                      components, choose different color schemes, and select
                      which metrics to display on your dashboard.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>
                      Is mobile support available?
                    </AccordionTrigger>
                    <AccordionContent>
                      Absolutely! The dashboard is fully responsive and works
                      seamlessly on all devices including tablets and mobile
                      phones.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* Additional Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      "User registration",
                      "Payment processed",
                      "Profile update",
                      "New subscription",
                    ].map((activity, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-2 rounded-lg bg-muted/30"
                      >
                        <div className="h-2 w-2 rounded-full bg-primary"></div>
                        <span className="text-sm">{activity}</span>
                        <span className="text-xs text-muted-foreground ml-auto">
                          2h ago
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="h-16">
                      Add User
                    </Button>
                    <Button variant="outline" className="h-16">
                      Generate Report
                    </Button>
                    <Button variant="outline" className="h-16">
                      Settings
                    </Button>
                    <Button variant="outline" className="h-16">
                      Help Center
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </ScrollArea>

        {/* Footer */}
        <footer className="border-t bg-muted/20 px-6 py-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>© 2024 Your Company. All rights reserved.</span>
            <div className="flex gap-4">
              <Button
                variant="link"
                className="h-auto p-0 text-muted-foreground"
              >
                Privacy
              </Button>
              <Button
                variant="link"
                className="h-auto p-0 text-muted-foreground"
              >
                Terms
              </Button>
              <Button
                variant="link"
                className="h-auto p-0 text-muted-foreground"
              >
                Support
              </Button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
