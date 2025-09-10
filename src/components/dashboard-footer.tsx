import { Bug } from "lucide-react";
import { Button } from "./ui/button";

export function DashboardFooter() {
    return (
        <footer className="p-4 border-t bg-background mt-auto">
            <div className="container flex justify-end">
                <Button asChild variant="outline" size="sm">
                    <a href="mailto:joeladdarwin@gmail.com?subject=Website Issue Report">
                        <Bug className="mr-2 h-4 w-4" />
                        Report an Issue
                    </a>
                </Button>
            </div>
        </footer>
    );
}
