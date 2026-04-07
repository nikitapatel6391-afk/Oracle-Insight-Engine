import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  role: z.string().min(1, "Please select a role"),
  experience: z.string().min(1, "Please select an experience level"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface UserProfile extends ProfileFormValues {
  joinedAt: string;
}

export default function Account() {
  const [profile, setProfile] = useLocalStorage<UserProfile | null>("tarot_user_profile", null);
  const { toast } = useToast();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "",
      experience: "",
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        name: profile.name,
        email: profile.email,
        role: profile.role,
        experience: profile.experience,
      });
    }
  }, [profile, form]);

  const onSubmit = (data: ProfileFormValues) => {
    const joinedAt = profile?.joinedAt || new Date().toISOString();
    setProfile({ ...data, joinedAt });
    toast({
      title: "Profile Saved",
      description: "Your practitioner workspace is configured.",
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-primary mb-2">Practitioner Profile</h1>
        <p className="text-muted-foreground">Configure your professional workspace settings.</p>
      </div>

      <Card className="border-border bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif">Personal Details</CardTitle>
          <CardDescription>This information is stored locally on your device.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Practitioner Name</FormLabel>
                    <FormControl>
                      <Input data-testid="input-name" placeholder="E.g., Jane Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input data-testid="input-email" type="email" placeholder="jane@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Role</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-role">
                          <SelectValue placeholder="Select your practice type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Professional Tarot Reader">Professional Tarot Reader</SelectItem>
                        <SelectItem value="Therapist/Coach">Therapist/Coach</SelectItem>
                        <SelectItem value="Spiritual Counselor">Spiritual Counselor</SelectItem>
                        <SelectItem value="Personal Practice">Personal Practice</SelectItem>
                        <SelectItem value="Student">Student</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Experience Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-experience">
                          <SelectValue placeholder="Select your experience" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                        <SelectItem value="Professional">Professional</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="pt-4 flex items-center justify-between">
                {profile?.joinedAt && (
                  <span className="text-xs text-muted-foreground">
                    Workspace created: {new Date(profile.joinedAt).toLocaleDateString()}
                  </span>
                )}
                <Button type="submit" data-testid="btn-save-profile">
                  Save Profile
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
