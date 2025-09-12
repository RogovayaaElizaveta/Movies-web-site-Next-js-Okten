import { redirect } from 'next/navigation';
export default function Home(){ 
    //серверний редірект
    redirect('/movies'); 
}
