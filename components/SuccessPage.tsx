import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Card from './ui/Card';
import Button from './ui/Button';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';

const SuccessPage: React.FC = () => {
    const router = useRouter();
    const { slug, editToken, isUpdate } = router.query as { slug: string, editToken: string, isUpdate?: string };
    const [publicLinkCopied, setPublicLinkCopied] = useState(false);
    const [editLinkCopied, setEditLinkCopied] = useState(false);

    // Ensure isUpdate is a boolean
    const isUpdateBool = isUpdate === 'true';
    
    const publicUrl = `${window.location.origin}/@/${slug}`;
    const editUrl = `${window.location.origin}/edit/${editToken}`;

    // Effect to handle cases where slug or editToken might not be immediately available
    useEffect(() => {
        if (!slug || !editToken) {
            // Optionally redirect or show an error if essential data is missing
            // router.push('/'); 
        }
    }, [slug, editToken, router]);

    const handleCopy = (text: string, type: 'public' | 'edit') => {
        navigator.clipboard.writeText(text).then(() => {
            if (type === 'public') {
                setPublicLinkCopied(true);
                setTimeout(() => setPublicLinkCopied(false), 2000);
            } else {
                setEditLinkCopied(true);
                setTimeout(() => setEditLinkCopied(false), 2000);
            }
        });
    };

    if (!slug || !editToken) {
        return (
            <div className="max-w-2xl mx-auto text-center">
                <h1 className="text-2xl font-bold">Oops! Algo deu errado.</h1>
                <p className="mt-4">Não conseguimos encontrar os dados do seu catálogo. Tente criá-lo novamente.</p>
                <Link href="/">
                    <Button>Voltar para o início</Button>
                </Link>
            </div>
        );
    }
    
    return (
        <div className="max-w-2xl mx-auto text-center">
             <div className="mb-6">
                <div className="mx-auto bg-green-100 rounded-full h-16 w-16 flex items-center justify-center">
                    <CheckIcon className="h-8 w-8 text-green-600" />
                </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{isUpdateBool ? 'Catálogo atualizado com sucesso!' : 'Seu catálogo foi publicado!'}</h1>
            <p className="mt-3 text-lg text-gray-600">
                {isUpdateBool
                    ? 'Suas alterações foram salvas. Você pode visualizar o catálogo atualizado no link público.'
                    : 'Compartilhe sua vitrine com o mundo e guarde seu link de edição em um local seguro.'
                }
            </p>

            <div className="space-y-8 mt-10 text-left">
                <Card>
                    <h2 className="text-xl font-semibold">1. Seu Link Público</h2>
                    <p className="text-gray-600 mt-1 mb-4 text-sm">Este é o link para compartilhar com seus clientes via WhatsApp, redes sociais, etc.</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                        <input type="text" readOnly value={publicUrl} className="flex-grow w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm text-gray-700" />
                        <Button variant="secondary" onClick={() => handleCopy(publicUrl, 'public')} className="w-full sm:w-auto">
                            {publicLinkCopied ? <CheckIcon /> : <CopyIcon />}
                            {publicLinkCopied ? 'Copiado!' : 'Copiar'}
                        </Button>
                    </div>
                     <a href={publicUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block">
                        <Button size="sm">Visualizar Catálogo</Button>
                    </a>
                </Card>

                <Card className="border-t-4 border-yellow-400 bg-yellow-50">
                    <h2 className="text-xl font-semibold text-yellow-900">2. Seu Link de Edição (Secreto!)</h2>
                    <p className="text-yellow-800 mt-1 mb-4 text-sm">
                        <strong>MUITO IMPORTANTE:</strong> Salve este link! É a única forma de editar seu catálogo. 
                        Guarde-o nos seus favoritos ou envie para seu próprio email.
                    </p>
                     <div className="flex flex-col sm:flex-row gap-2">
                        <input type="text" readOnly value={editUrl} className="flex-grow w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm text-gray-700" />
                        <Button variant="secondary" onClick={() => handleCopy(editUrl, 'edit')} className="w-full sm:w-auto">
                            {editLinkCopied ? <CheckIcon /> : <CopyIcon />}
                            {editLinkCopied ? 'Copiado!' : 'Copiar'}
                        </Button>
                    </div>
                </Card>
            </div>

            <div className="mt-10">
                <Link href="/">
                    <Button size="lg">Criar um novo catálogo</Button>
                </Link>
            </div>
        </div>
    );
};

export default SuccessPage;