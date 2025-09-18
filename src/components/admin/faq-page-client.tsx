
'use client';

import { useState, useTransition, useEffect } from 'react';
import type { FaqItem, LanguageConfig } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, Trash2, Edit } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { addFaqAction, updateFaqAction, deleteFaqAction, getFaqs } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

export function FaqPageClient({ initialFaqs, langConfig }: { initialFaqs: FaqItem[], langConfig: LanguageConfig }) {
  const [faqs, setFaqs] = useState(initialFaqs);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);

  // Form state
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [questionLang2, setQuestionLang2] = useState('');
  const [answerLang2, setAnswerLang2] = useState('');

  // Delete state
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [faqToDelete, setFaqToDelete] = useState<FaqItem | null>(null);
  
  const secondLanguageEnabled = langConfig?.enabled && langConfig.secondLanguage;
  const langKey = langConfig?.secondLanguage;
  const languageMap: Record<string, string> = {
    'hi': 'Hindi',
    'ta': 'Tamil',
    'ml': 'Malayalam',
    'mr': 'Marathi',
    'te': 'Telugu',
    'kn': 'Kannada',
    'bn': 'Bengali',
    'gu': 'Gujarati',
    'pa': 'Punjabi',
  };
  const langName = secondLanguageEnabled ? languageMap[langConfig.secondLanguage as string] : '';

  const refreshFaqs = () => {
    startTransition(async () => {
      const updatedFaqs = await getFaqs();
      setFaqs(updatedFaqs);
    });
  };

  const resetForm = () => {
    setQuestion('');
    setAnswer('');
    setQuestionLang2('');
    setAnswerLang2('');
    setEditingFaq(null);
  };

  const handleOpenAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (faq: FaqItem) => {
    setEditingFaq(faq);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    if (secondLanguageEnabled && langKey) {
        setQuestionLang2(faq[`question_${langKey}` as keyof FaqItem] as string || '');
        setAnswerLang2(faq[`answer_${langKey}` as keyof FaqItem] as string || '');
    }
    setIsModalOpen(true);
  };
  
  const handleOpenDeleteAlert = (faq: FaqItem) => {
    setFaqToDelete(faq);
    setIsDeleteAlertOpen(true);
  };

  const handleFormSubmit = () => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append('question', question);
      formData.append('answer', answer);

      if (editingFaq) {
        formData.append('id', editingFaq.id);
      }
      
      if (secondLanguageEnabled && langKey) {
        formData.append(`question_${langKey}`, questionLang2);
        formData.append(`answer_${langKey}`, answerLang2);
      }
      
      const action = editingFaq ? updateFaqAction : addFaqAction;
      const result = await action(null, formData);

      if (result.errors) {
        toast({ title: "Error", description: result.message, variant: "destructive" });
      } else {
        toast({ title: "Success", description: result.message });
        setIsModalOpen(false);
        refreshFaqs();
      }
    });
  };
  
  const handleConfirmDelete = () => {
      if (!faqToDelete) return;
      startTransition(async () => {
          await deleteFaqAction(faqToDelete.id);
          toast({ title: "Success", description: "FAQ deleted successfully." });
          refreshFaqs();
          setIsDeleteAlertOpen(false);
      });
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={handleOpenAddModal}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add FAQ
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Existing FAQs</CardTitle>
          <CardDescription>A list of all frequently asked questions currently on the website.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map(faq => (
              <AccordionItem key={faq.id} value={faq.id}>
                <div className="flex items-center w-full">
                    <AccordionTrigger className="flex-grow hover:no-underline text-left font-semibold">
                        {faq.question}
                    </AccordionTrigger>
                    <div className="flex items-center gap-1 pl-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleOpenEditModal(faq)}>
                            <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleOpenDeleteAlert(faq)}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                <AccordionContent className="whitespace-pre-wrap">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
             {faqs.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                    <p>No FAQs created yet.</p>
                </div>
            )}
          </Accordion>
        </CardContent>
      </Card>

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingFaq ? 'Edit FAQ' : 'Add New FAQ'}</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="question">Question {secondLanguageEnabled && '(English)'}</Label>
              <Input id="question" value={question} onChange={e => setQuestion(e.target.value)} />
            </div>
             {secondLanguageEnabled && (
                <div className="space-y-2">
                    <Label htmlFor="question_lang_2">Question ({langName})</Label>
                    <Input id="question_lang_2" value={questionLang2} onChange={e => setQuestionLang2(e.target.value)} />
                </div>
             )}
            <div className="space-y-2">
              <Label htmlFor="answer">Answer {secondLanguageEnabled && '(English)'}</Label>
              <Textarea id="answer" value={answer} onChange={e => setAnswer(e.target.value)} rows={5} />
            </div>
             {secondLanguageEnabled && (
                 <div className="space-y-2">
                    <Label htmlFor="answer_lang_2">Answer ({langName})</Label>
                    <Textarea id="answer_lang_2" value={answerLang2} onChange={e => setAnswerLang2(e.target.value)} rows={5} />
                </div>
            )}
          </div>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button onClick={handleFormSubmit} disabled={isPending}>{isPending ? 'Saving...' : 'Save FAQ'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation */}
        <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                       This will permanently delete this FAQ. This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive hover:bg-destructive/90" disabled={isPending}>
                        {isPending ? "Deleting..." : "Delete"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>

    </div>
  );
}
