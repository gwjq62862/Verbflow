"use client"

import { useEffect } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Plus, Notebook, Globe } from 'lucide-react'

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { createTopic } from '@/lib/actions/topic'
import { toast } from 'sonner'

const topicSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  slug: z.string(),
  description: z.string().min(5, "Please provide a brief description"),
})

type TopicFormValues = z.infer<typeof topicSchema>

const TopicPage = () => {
  const form = useForm<TopicFormValues>({
    resolver: zodResolver(topicSchema),
    defaultValues: { name: "", slug: "", description: "" },
  })

  const watchedName = form.watch("name")

  useEffect(() => {
    if (watchedName) {
      const slug = watchedName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')
      form.setValue("slug", slug, { shouldValidate: watchedName.length > 1 })
    } else {
      form.setValue("slug", "")
    }
  }, [watchedName, form])

  async function onSubmit(values: TopicFormValues) {
    const promise = createTopic(values);

    toast.promise(promise, {
      loading: 'Saving your topic...',
      success: (data) => {
        if (!data.success) throw new Error(data.error);
        form.reset();
        return `Topic "${values.name}" has been created!`;
      },
      error: (err) => err.message || "Failed to create topic.",
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Topics</h1>
        <p className="text-muted-foreground">Manage categories for your phrasal verbs.</p>
      </div>

      <Separator />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="md:col-span-1 h-fit sticky top-20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Plus className="size-5" />
              New Topic
            </CardTitle>
            <CardDescription>Add a new category to group your verbs.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Socializing" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="slug"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Slug</FormLabel>
                      <FormControl>
                        <Input placeholder="socializing" {...field} readOnly className="bg-muted cursor-not-allowed" />
                      </FormControl>
                      <FormDescription>Generated automatically.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Verbs used for meeting people..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full">Create Topic</Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Existing Topics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["Travel", "Work", "Relationships"].map((topic) => (
              <Card key={topic} className="group hover:border-primary transition-colors cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <Notebook className="size-5" />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground">/{topic.toLowerCase()}</span>
                  </div>
                  <CardTitle className="mt-2">{topic}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    Phrasal verbs commonly used in {topic.toLowerCase()} contexts.
                  </p>
                  <div className="flex items-center gap-4 mt-4 text-xs font-medium">
                    <span className="flex items-center gap-1 text-blue-500">
                      <Globe className="size-3" /> 12 Verbs
                    </span>
                    <span className="text-muted-foreground">Created 2 days ago</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopicPage
