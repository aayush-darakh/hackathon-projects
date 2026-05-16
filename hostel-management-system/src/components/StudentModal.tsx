import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Student {
  student_id: number;
  name: string;
  contact_no: number;
  email_id: string;
  dob: string;
  address: string;
  course: string;
}

interface StudentModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (student: Partial<Student>) => Promise<void>;
  student?: Student | null;
  mode: 'add' | 'edit';
}

export const StudentModal = ({ open, onClose, onSave, student, mode }: StudentModalProps) => {
  const [formData, setFormData] = useState<Partial<Student>>({
    student_id: 0,
    name: '',
    contact_no: 0,
    email_id: '',
    dob: '',
    address: '',
    course: ''
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (student && mode === 'edit') {
      setFormData(student);
    } else {
      setFormData({
        student_id: 0,
        name: '',
        contact_no: 0,
        email_id: '',
        dob: '',
        address: '',
        course: ''
      });
    }
  }, [student, mode, open]);

  const validateForm = (): boolean => {
    if (!formData.student_id || formData.student_id <= 0) {
      toast.error("Please enter a valid student ID");
      return false;
    }
    if (!formData.name?.trim()) {
      toast.error("Name is required");
      return false;
    }
    if (!formData.contact_no || formData.contact_no <= 0) {
      toast.error("Please enter a valid contact number");
      return false;
    }
    if (!formData.email_id?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email_id)) {
      toast.error("Please enter a valid email address");
      return false;
    }
    if (!formData.dob) {
      toast.error("Date of birth is required");
      return false;
    }
    if (!formData.address?.trim()) {
      toast.error("Address is required");
      return false;
    }
    if (!formData.course?.trim()) {
      toast.error("Course is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error("Error saving student:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            {mode === 'add' ? 'Add New Student' : 'Edit Student'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="student_id">Student ID *</Label>
                <Input
                  id="student_id"
                  type="number"
                  value={formData.student_id || ''}
                  onChange={(e) => setFormData({ ...formData, student_id: parseInt(e.target.value) || 0 })}
                  disabled={mode === 'edit'}
                  className="transition-all focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="transition-all focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contact_no">Contact Number *</Label>
                <Input
                  id="contact_no"
                  type="number"
                  value={formData.contact_no || ''}
                  onChange={(e) => setFormData({ ...formData, contact_no: parseInt(e.target.value) || 0 })}
                  className="transition-all focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email_id">Email *</Label>
                <Input
                  id="email_id"
                  type="email"
                  value={formData.email_id || ''}
                  onChange={(e) => setFormData({ ...formData, email_id: e.target.value })}
                  className="transition-all focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth *</Label>
                <Input
                  id="dob"
                  type="date"
                  value={formData.dob || ''}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="transition-all focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="course">Course *</Label>
                <Input
                  id="course"
                  value={formData.course || ''}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="transition-all focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <Input
                id="address"
                value={formData.address || ''}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="transition-all focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-primary hover:bg-primary/90 transition-colors">
              {loading ? 'Saving...' : mode === 'add' ? 'Add Student' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
