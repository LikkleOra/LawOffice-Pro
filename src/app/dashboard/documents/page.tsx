import {
  Download,
  MoreVertical,
  Upload,
  File as FileIcon,
  FileText,
  FileImage,
  CircleDot,
  CheckCircle2,
  XCircle,
  MoreHorizontal,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { documents } from '@/lib/placeholder-data';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';


const getFileIcon = (type: string) => {
  if (type === 'PDF') return <FileText className="w-6 h-6 text-red-600" />;
  if (type === 'DOCX') return <FileIcon className="w-6 h-6 text-blue-600" />;
  if (type.includes('PNG') || type.includes('JPG'))
    return <FileImage className="w-6 h-6 text-green-600" />;
  return <FileIcon className="w-6 h-6" />;
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Approved':
      return <CheckCircle2 className="w-4 h-4 text-green-600" />;
    case 'Pending Review':
      return <CircleDot className="w-4 h-4 text-yellow-600" />;
    case 'Rejected':
      return <XCircle className="w-4 h-4 text-red-600" />;
    default:
      return null;
  }
};

export default function DocumentsPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Documents
        </h1>
        <div className="ml-auto">
          <Button className="bg-accent hover:bg-accent/90">
            <Upload className="mr-2 h-4 w-4" />
            Upload Document
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Documents</CardTitle>
          <CardDescription>
            Browse and manage all case-related documents.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-4">
            {documents.slice(0,15).map((doc) => (
              <li
                key={doc.id}
                className="flex items-center gap-4 p-2 rounded-lg hover:bg-secondary"
              >
                <div className="p-2 bg-muted rounded-md">
                  {getFileIcon(doc.type)}
                </div>
                <div className="grid gap-1 flex-1">
                  <p className="font-medium">{doc.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {doc.size} - Uploaded on {formatDate(doc.uploadDate)}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {getStatusIcon(doc.status)}
                  <span>{doc.status}</span>
                </div>
                <Badge variant="outline">{doc.caseId}</Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </DropdownMenuItem>
                    <DropdownMenuItem>Preview</DropdownMenuItem>
                    <DropdownMenuItem>Share</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
       <Pagination>
        <PaginationContent>
            <PaginationItem>
                <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
                <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
                <PaginationLink href="#" isActive>
                    2
                </PaginationLink>
            </PaginationItem>
            <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
                <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
                <PaginationNext href="#" />
            </PaginationItem>
        </PaginationContent>
    </Pagination>
    </div>
  );
}