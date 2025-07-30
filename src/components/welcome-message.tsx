import { generateWelcomeMessage } from '@/ai/flows/generate-welcome-message';

export async function WelcomeMessage() {
  const welcome = await generateWelcomeMessage({
    schoolName: 'St. Lassalle Thoothukudi',
    keyAspects: 'academic excellence, vibrant community, and innovative programs',
    targetAudience: 'prospective students and parents'
  });

  return (
    <p className="mt-4 text-lg text-foreground/80">
      {welcome.welcomeMessage}
    </p>
  );
}
