"use client"

/**
 * [INPUT]: All atom components from @/components/ui/*,
 *          lucide-react icons, react useState,
 *          react-accessible-treeview flattenTree
 * [OUTPUT]: AtomShowcase — live demos of every key UI atom
 * [POS]: app/design-system/_sections atom showcase page section
 * [PROTOCOL]: update this header on change, then check CLAUDE.md
 */

import * as React from "react"
import {
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Terminal,
  AlertCircle,
  Settings,
  User,
  LogOut,
  Mail,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  UI atom imports                                                    */
/* ------------------------------------------------------------------ */

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ExpandingTextarea } from "@/components/ui/expanding-textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { RadioGroupCard, RadioGroupCardItem } from "@/components/ui/radio-group-card"
import {
  RadioGroupStacked, RadioGroupStackedItem,
} from "@/components/ui/radio-group-stacked"
import { Slider } from "@/components/ui/slider"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Avatar, AvatarImage, AvatarFallback,
} from "@/components/ui/avatar"
import {
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter,
} from "@/components/ui/card"
import {
  Accordion, AccordionItem, AccordionTrigger, AccordionContent,
} from "@/components/ui/accordion"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import {
  AlertDialog, AlertDialogTrigger, AlertDialogContent,
  AlertDialogHeader, AlertDialogTitle, AlertDialogDescription,
  AlertDialogFooter, AlertDialogAction, AlertDialogCancel,
} from "@/components/ui/alert-dialog"
import {
  Dialog, DialogTrigger, DialogContent,
  DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog"
import {
  Sheet, SheetTrigger, SheetContent,
  SheetHeader, SheetTitle, SheetDescription,
} from "@/components/ui/sheet"
import {
  Drawer, DrawerTrigger, DrawerContent,
  DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose,
} from "@/components/ui/drawer"
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Tooltip, TooltipTrigger, TooltipContent, TooltipProvider,
} from "@/components/ui/tooltip"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Calendar } from "@/components/ui/calendar"
import { DatePicker } from "@/components/ui/date-picker"
import { NavMenu, NavMenuItem } from "@/components/ui/nav-menu"
import {
  Field, FieldLabel, FieldDescription, FieldError,
} from "@/components/ui/field"
import { TreeView, TreeViewItem, flattenTree } from "@/components/ui/tree-view"
import {
  Breadcrumb, BreadcrumbList, BreadcrumbItem,
  BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import {
  Pagination, PaginationContent, PaginationItem,
  PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis,
} from "@/components/ui/pagination"

/* ------------------------------------------------------------------ */
/*  DemoCard                                                          */
/* ------------------------------------------------------------------ */

function DemoCard({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div id={title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-20">
      <h3 className="text-sm font-mono text-muted-foreground mb-3">{title}</h3>
      <div className="rounded-lg border bg-card p-6">{children}</div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Tree data                                                         */
/* ------------------------------------------------------------------ */

const treeData = flattenTree({
  name: "",
  children: [
    {
      name: "src",
      children: [
        {
          name: "components",
          children: [{ name: "Button.tsx" }, { name: "Card.tsx" }],
        },
        { name: "lib", children: [{ name: "utils.ts" }] },
      ],
    },
    { name: "package.json" },
  ],
})

/* ================================================================== */
/*  AtomShowcase                                                      */
/* ================================================================== */

export function AtomShowcase() {
  const [expandText, setExpandText] = React.useState(
    "Type more lines and watch me grow..."
  )
  const [pickerDate, setPickerDate] = React.useState<Date | undefined>()
  const [calendarDate, setCalendarDate] = React.useState<Date | undefined>(
    new Date()
  )

  return (
    <div className="grid gap-10">
      {/* -------------------------------------------------------------- */}
      {/*  Button                                                        */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Button">
        <div className="flex flex-wrap gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button size="xs">XS</Button>
          <Button size="sm">SM</Button>
          <Button size="default">Default</Button>
          <Button size="lg">LG</Button>
          <Button disabled>Disabled</Button>
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Badge                                                         */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Badge">
        <div className="flex flex-wrap gap-3">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Input                                                         */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Input">
        <div className="grid gap-3 max-w-sm">
          <Input placeholder="Default input" />
          <Input placeholder="Disabled" disabled />
          <Input type="email" placeholder="Email address" />
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Textarea                                                      */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Textarea">
        <Textarea
          placeholder="Write something here..."
          className="max-w-sm"
        />
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Expanding Textarea                                            */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Expanding Textarea">
        <ExpandingTextarea
          value={expandText}
          onChange={(e) => setExpandText(e.target.value)}
          placeholder="Auto-grows as you type..."
          className="max-w-sm"
        />
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Label                                                         */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Label">
        <Label htmlFor="label-demo">Username</Label>
        <Input id="label-demo" placeholder="john_doe" className="mt-2 max-w-sm" />
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Checkbox                                                      */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Checkbox">
        <div className="grid gap-3">
          <div className="flex items-center gap-2">
            <Checkbox id="cb-1" defaultChecked />
            <Label htmlFor="cb-1">Checked</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-2" />
            <Label htmlFor="cb-2">Unchecked</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-3" disabled />
            <Label htmlFor="cb-3">Disabled</Label>
          </div>
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Switch                                                        */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Switch">
        <div className="grid gap-4">
          <div className="flex items-center gap-2">
            <Switch id="sw-1" defaultChecked />
            <Label htmlFor="sw-1">Notifications</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="sw-2" />
            <Label htmlFor="sw-2">Dark mode</Label>
          </div>
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Select                                                        */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Select">
        <Select>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
          </SelectContent>
        </Select>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Radio Group                                                   */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Radio Group">
        <RadioGroup defaultValue="comfortable">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="default" id="rg-1" />
            <Label htmlFor="rg-1">Default</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="comfortable" id="rg-2" />
            <Label htmlFor="rg-2">Comfortable</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="compact" id="rg-3" />
            <Label htmlFor="rg-3">Compact</Label>
          </div>
        </RadioGroup>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Radio Group Card                                              */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Radio Group Card">
        <RadioGroupCard defaultValue="startup" className="grid-cols-3 max-w-lg">
          <RadioGroupCardItem id="rgc-1" value="startup" label="Startup">
            Move fast, break things
          </RadioGroupCardItem>
          <RadioGroupCardItem id="rgc-2" value="enterprise" label="Enterprise">
            Scale with confidence
          </RadioGroupCardItem>
          <RadioGroupCardItem id="rgc-3" value="agency" label="Agency">
            Client-focused delivery
          </RadioGroupCardItem>
        </RadioGroupCard>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Radio Group Stacked                                           */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Radio Group Stacked">
        <RadioGroupStacked defaultValue="email" className="max-w-sm">
          <RadioGroupStackedItem
            id="rgs-1" value="email"
            label="Email" description="Receive via email"
          />
          <RadioGroupStackedItem
            id="rgs-2" value="sms"
            label="SMS" description="Receive via text message"
          />
          <RadioGroupStackedItem
            id="rgs-3" value="push"
            label="Push" description="Receive via push notification"
          />
        </RadioGroupStacked>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Slider                                                        */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Slider">
        <Slider defaultValue={[40]} max={100} step={1} className="max-w-sm" />
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Toggle                                                        */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Toggle">
        <div className="flex gap-2">
          <Toggle aria-label="Toggle bold">
            <Bold className="size-4" />
          </Toggle>
          <Toggle aria-label="Toggle italic">
            <Italic className="size-4" />
          </Toggle>
          <Toggle variant="outline" aria-label="Toggle bold outline">
            <Bold className="size-4" />
          </Toggle>
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Toggle Group                                                  */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Toggle Group">
        <ToggleGroup type="single" variant="outline" defaultValue="center">
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeft className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenter className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRight className="size-4" />
          </ToggleGroupItem>
        </ToggleGroup>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Avatar                                                        */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Avatar">
        <div className="flex items-center gap-4">
          <Avatar size="sm">
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Card                                                          */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Card">
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Card description goes here.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Content body with details and information.</p>
          </CardContent>
          <CardFooter>
            <Button size="sm">Action</Button>
          </CardFooter>
        </Card>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Accordion                                                     */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Accordion">
        <Accordion type="single" collapsible className="max-w-sm">
          <AccordionItem value="item-1">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
              Yes. It adheres to the WAI-ARIA design pattern.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Is it styled?</AccordionTrigger>
            <AccordionContent>
              Yes. It comes with default styles via Tailwind CSS.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Is it animated?</AccordionTrigger>
            <AccordionContent>
              Yes. It uses CSS animations for smooth transitions.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Alert                                                         */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Alert">
        <div className="grid gap-4 max-w-md">
          <Alert>
            <Terminal className="size-4" />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>
              You can add components to your app using the CLI.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircle className="size-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Your session has expired. Please log in again.
            </AlertDescription>
          </Alert>
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Alert Dialog                                                  */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Alert Dialog">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">Delete Account</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your
                account and remove your data from our servers.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Dialog                                                        */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Dialog">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Edit Profile</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when done.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="dlg-name">Name</Label>
                <Input id="dlg-name" defaultValue="Pedro Duarte" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dlg-user">Username</Label>
                <Input id="dlg-user" defaultValue="@peduarte" />
              </div>
            </div>
            <DialogFooter>
              <Button>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Sheet                                                         */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Sheet">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open Sheet</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet Title</SheetTitle>
              <SheetDescription>
                This is a side panel for secondary content.
              </SheetDescription>
            </SheetHeader>
            <div className="p-4">
              <p className="text-sm text-muted-foreground">Sheet body content.</p>
            </div>
          </SheetContent>
        </Sheet>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Drawer                                                        */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Drawer">
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Open Drawer</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Drawer Title</DrawerTitle>
              <DrawerDescription>
                A bottom-sheet style panel.
              </DrawerDescription>
            </DrawerHeader>
            <div className="p-4">
              <p className="text-sm text-muted-foreground">Drawer body.</p>
            </div>
            <DrawerFooter>
              <Button>Submit</Button>
              <DrawerClose asChild>
                <Button variant="outline">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Dropdown Menu                                                 */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Dropdown Menu">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <Settings className="size-4" /> Options
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="size-4" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Mail className="size-4" /> Email
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="size-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Tabs                                                          */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Tabs">
        <Tabs defaultValue="account" className="max-w-md">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="pt-4">
            <p className="text-sm text-muted-foreground">
              Manage your account settings and preferences.
            </p>
          </TabsContent>
          <TabsContent value="password" className="pt-4">
            <p className="text-sm text-muted-foreground">
              Change your password and security settings.
            </p>
          </TabsContent>
          <TabsContent value="team" className="pt-4">
            <p className="text-sm text-muted-foreground">
              Invite team members and manage roles.
            </p>
          </TabsContent>
        </Tabs>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Tooltip                                                       */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Tooltip">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Hover me</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>This is a tooltip</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Progress                                                      */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Progress">
        <Progress value={60} className="max-w-sm" />
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Skeleton                                                      */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Skeleton">
        <div className="flex items-center gap-4">
          <Skeleton className="size-10 rounded-full" />
          <div className="grid gap-2">
            <Skeleton className="h-4 w-[200px]" />
            <Skeleton className="h-4 w-[150px]" />
          </div>
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Calendar                                                      */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Calendar">
        <Calendar
          mode="single"
          selected={calendarDate}
          onSelect={setCalendarDate}
          className="rounded-md border w-fit"
        />
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Date Picker                                                   */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Date Picker">
        <DatePicker
          date={pickerDate}
          onDateChange={setPickerDate}
          placeholder="Select a date"
        />
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Nav Menu                                                      */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Nav Menu">
        <NavMenu>
          <NavMenuItem href="#" active>Overview</NavMenuItem>
          <NavMenuItem href="#">Analytics</NavMenuItem>
          <NavMenuItem href="#">Reports</NavMenuItem>
          <NavMenuItem href="#">Settings</NavMenuItem>
        </NavMenu>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Field                                                         */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Field">
        <div className="max-w-sm grid gap-6">
          <Field>
            <FieldLabel htmlFor="f-email">Email</FieldLabel>
            <Input id="f-email" placeholder="you@example.com" />
            <FieldDescription>We will never share your email.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="f-err">Username</FieldLabel>
            <Input id="f-err" defaultValue="ab" />
            <FieldError
              errors={[{ message: "Username must be at least 3 characters." }]}
            />
          </Field>
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Tree View                                                     */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Tree View">
        <div className="max-w-xs">
          <TreeView
            data={treeData}
            aria-label="File tree"
            nodeRenderer={({
              element,
              isBranch,
              isExpanded,
              isSelected,
              getNodeProps,
              level,
            }) => (
              <div {...getNodeProps()}>
                <TreeViewItem
                  name={element.name}
                  isBranch={isBranch}
                  isExpanded={isExpanded}
                  isSelected={isSelected}
                  level={level}
                />
              </div>
            )}
          />
        </div>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Breadcrumb                                                    */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Breadcrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </DemoCard>

      {/* -------------------------------------------------------------- */}
      {/*  Pagination                                                    */}
      {/* -------------------------------------------------------------- */}
      <DemoCard title="Pagination">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </DemoCard>
    </div>
  )
}
