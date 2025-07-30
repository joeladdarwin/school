import { EventForm } from "@/components/admin/event-form";

export default function AdminPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Admin Panel</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Manage website content here.
        </p>
      </div>
      
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold font-headline mb-4">Add New Event</h2>
        <EventForm />
      </div>
    </div>
  );
}
