import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <SignIn
      appearance={{
        variables: {
          colorPrimary: "#8b5cf6",
          colorBackground: "#0f0f17",
          colorInputBackground: "#18181b",
          colorInputText: "#f8fafc",
          colorText: "#f8fafc",
          colorTextSecondary: "#94a3b8",
          borderRadius: "0.75rem",
        },
        elements: {
          card: "bg-card border border-border shadow-xl",
          headerTitle: "text-foreground",
          headerSubtitle: "text-muted-foreground",
          socialButtonsBlockButton: "border border-border bg-secondary hover:bg-accent text-foreground",
          formFieldInput: "bg-secondary border border-input text-foreground placeholder:text-muted-foreground",
          footerActionLink: "text-violet-400 hover:text-violet-300",
        },
      }}
    />
  );
}
