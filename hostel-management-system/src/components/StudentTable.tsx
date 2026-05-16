import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { format } from "date-fns";

interface Student {
  student_id: number;
  name: string;
  contact_no: number;
  email_id: string;
  dob: string;
  address: string;
  course: string;
}

interface StudentTableProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: number) => void;
}

export const StudentTable = ({ students, onEdit, onDelete }: StudentTableProps) => {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/70">
            <TableHead className="font-semibold text-foreground">Student ID</TableHead>
            <TableHead className="font-semibold text-foreground">Name</TableHead>
            <TableHead className="font-semibold text-foreground">Contact</TableHead>
            <TableHead className="font-semibold text-foreground">Email</TableHead>
            <TableHead className="font-semibold text-foreground">DOB</TableHead>
            <TableHead className="font-semibold text-foreground">Address</TableHead>
            <TableHead className="font-semibold text-foreground">Course</TableHead>
            <TableHead className="font-semibold text-foreground text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                No students found. Add your first student!
              </TableCell>
            </TableRow>
          ) : (
            students.map((student) => (
              <TableRow key={student.student_id} className="hover:bg-muted/30 transition-colors">
                <TableCell className="font-medium">{student.student_id}</TableCell>
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.contact_no}</TableCell>
                <TableCell className="text-sm">{student.email_id}</TableCell>
                <TableCell>{format(new Date(student.dob), 'dd/MM/yyyy')}</TableCell>
                <TableCell>{student.address}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {student.course}
                  </span>
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(student)}
                    className="hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(student.student_id)}
                    className="hover:bg-destructive/10 hover:text-destructive transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
