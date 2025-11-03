"use client"
import { useProfileForm } from './profile-from-zod'
import { Card,CardContent,CardDescription,CardHeader} from '@/components/ui/card';
import { 
  Form,
  FormControl,
  FormDescription,
  FormLabel,
  FormField,
  FormItem,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export function ProfileContext(){
const from = useProfileForm(); 


return(
    <div>
      <h1>Teste</h1>
    </div>
  )
}
