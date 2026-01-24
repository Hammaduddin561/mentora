import React from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export interface Persona {
    id: string;
    name: string;
    role: string;
    imageUrl: string;
    tone: string;
    subjects: string[];
}

interface PersonaCardProps {
    persona: Persona;
    onSelect?: (id: string) => void;
}

export const PersonaCard: React.FC<PersonaCardProps> = ({ persona, onSelect }) => {
    return (
        <Card className="w-full max-w-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="flex gap-4">
                    <Avatar className="h-12 w-12">
                        <AvatarImage src={persona.imageUrl} alt={persona.name} />
                        <AvatarFallback>{persona.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-semibold text-lg leading-tight">{persona.name}</h3>
                        <p className="text-sm text-muted-foreground">{persona.role}</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-green-600 dark:text-green-500">
                    <CheckCircle2 className="h-4 w-4" />
                    <span className="text-xs font-medium">Consented Persona</span>
                </div>
                <div className="flex flex-wrap gap-2">
                    {persona.subjects.map((subject) => (
                        <Badge key={subject} variant="secondary" className="text-xs">
                            {subject}
                        </Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                <Button
                    className="w-full"
                    onClick={() => onSelect && onSelect(persona.id)}
                >
                    Learn with this persona
                </Button>
            </CardFooter>
        </Card>
    );
};
