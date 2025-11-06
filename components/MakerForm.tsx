import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Product, CatalogData } from '../types';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import PlusIcon from './icons/PlusIcon';
import TrashIcon from './icons/TrashIcon';
import Textarea from './ui/Textarea';
import { createCatalog, getCatalogByEditToken, updateCatalog } from '../services/api';

const MakerForm: React.FC = () => {
  const { token: editToken } = useParams<{ token: string }>();
  const isEditing = !!editToken;

  const [step, setStep] = useState(1);
  const [initialLoading, setInitialLoading] = useState(isEditing);
  
  // Form State
  const [catalogId, setCatalogId] = useState<string | null>(null);
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [about, setAbout] = useState('');
  const [logo, setLogo] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([
    { id: crypto.randomUUID(), name: '', price: '', image: null, description: '' },
  ]);
  
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  
  useEffect(() => {
    if (isEditing && editToken) {
      const loadCatalogData = async () => {
        setInitialLoading(true);
        try {
          const data = await getCatalogByEditToken(editToken);
          if (data) {
            setCatalogId(data.id);
            setBusinessName(data.businessName);
            setCategory(data.category);
            setWhatsappNumber(data.whatsappNumber);
            setEmail(data.email || '');
            setAbout(data.about || '');
            setLogo(data.logo);
            setProducts(data.products.length > 0 ? data.products : [{ id: crypto.randomUUID(), name: '', price: '', image: null, description: '' }]);
          } else {
            setError("Catálogo não encontrado. O link de edição pode ser inválido.");
          }
        } catch (err) {
          setError("Ocorreu um erro ao carregar os dados para edição.");
        } finally {
          setInitialLoading(false);
        }
      };
      loadCatalogData();
    }
  }, [editToken, isEditing]);

  const handleNextStep = () => {
    if (step === 1) {
        if (!businessName || !whatsappNumber) {
          setError('Por favor, preencha o Nome do Negócio e o número de WhatsApp.');
          return;
        }
        if (!/^\d+$/.test(whatsappNumber.replace(/\s+/g, ''))) {
            setError('O número de WhatsApp deve conter apenas números.');
            return;
        }
    }
    setError('');
    setStep(s => s + 1);
  }

  const handlePrevStep = () => setStep(s => s - 1);

  const optimizeImage = (file: File, quality = 0.75, maxWidth = 800): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const aspect = img.width / img.height;
          canvas.width = Math.min(img.width, maxWidth);
          canvas.height = canvas.width / aspect;
          
          const ctx = canvas.getContext('2d');
          if (!ctx) return reject(new Error('Não foi possível obter o contexto do canvas.'));
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/webp', quality));
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleImageChange = async (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const optimizedImage = await optimizeImage(e.target.files[0]);
        handleProductChange(id, 'image', optimizedImage);
      } catch (error) {
        console.error("Erro ao otimizar a imagem:", error);
        setError("Ocorreu um erro ao processar a imagem. Tente novamente.");
      }
    }
  };
  
  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        try {
            const optimizedLogo = await optimizeImage(e.target.files[0], 0.8, 400);
            setLogo(optimizedLogo);
        } catch (error) {
            console.error("Erro ao otimizar o logo:", error);
            setError("Ocorreu um erro ao processar o logo. Tente novamente.");
        }
    }
  };

  const handleProductChange = (id: string, field: keyof Omit<Product, 'id'>, value: string | null) => {
    setProducts(products.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const addProduct = () => {
    setProducts([...products, { id: crypto.randomUUID(), name: '', price: '', image: null, description: '' }]);
  };

  const removeProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };
  
  const capitalizeWords = (str: string) => str.replace(/\b\w/g, char => char.toUpperCase());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const validProducts = products.filter(p => p.name && p.price);
    if (validProducts.length === 0 && !isEditing) {
        setError('Adicione pelo menos um produto com nome e preço.');
        setIsSubmitting(false);
        return;
    }
    
    for(const product of validProducts) {
        const priceSanitized = product.price.replace(',', '.');
        if (isNaN(parseFloat(priceSanitized))) {
            setError(`O preço "${product.price}" para o produto "${product.name}" não é um número válido.`);
            setIsSubmitting(false);
            return;
        }
    }

    const catalogData = {
      businessName: capitalizeWords(businessName.trim()),
      category: category.trim(),
      whatsappNumber: whatsappNumber.replace(/\D/g, ''),
      logo,
      about: about.trim(),
      email: email.trim(),
      products: validProducts.map(p => ({
          ...p,
          name: capitalizeWords(p.name.trim()),
          price: p.price.replace(',', '.'),
      })),
    };

    try {
      if (isEditing && catalogId && editToken) {
        const updatedCatalog = await updateCatalog(editToken, catalogData);
        // Em um app real, talvez navegar para a página do catálogo ou mostrar um 'toast' de sucesso.
        // Por simplicidade, vamos para a página de sucesso.
        navigate('/success', { state: { slug: updatedCatalog.slug, editToken: updatedCatalog.editToken, isUpdate: true } });
      } else {
        const newCatalog = await createCatalog(catalogData);
        navigate('/success', { state: { slug: newCatalog.slug, editToken: newCatalog.editToken } });
      }
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro desconhecido.');
      setIsSubmitting(false);
    }
  };

  if (initialLoading) {
      return (
        <div className="text-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Carregando dados para edição...</p>
        </div>
      );
  }
  
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <Card>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Passo 1: Informações do Negócio</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Nome do Negócio" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Ex: Padaria da Jane" required />
              <Input label="Categoria" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Ex: Pães e Doces Artesanais" />
              <Input label="Nº de WhatsApp" type="tel" value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} placeholder="Contato para pedidos" required />
              <Input label="Email (Opcional)" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu.email@exemplo.com" />
            </div>
            <div className="mt-6">
              <Textarea label="Sobre o Negócio (Opcional)" value={about} onChange={(e) => setAbout(e.target.value)} placeholder="Conte um pouco sobre seus produtos e sua história." />
            </div>
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Logo (Opcional)</label>
              <div className="mt-1 flex items-center gap-4">
                  {logo ? (
                      <img src={logo} alt="Prévia do logo" className="w-20 h-20 object-contain rounded-full bg-gray-100 p-1 shadow-sm" />
                  ) : (
                      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-gray-400">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
                      </div>
                  )}
                  <input type="file" accept="image/*" className="sr-only" id="logo-upload" onChange={handleLogoChange} />
                  <label htmlFor="logo-upload" className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                      {logo ? 'Trocar' : 'Enviar Logo'}
                  </label>
              </div>
            </div>
          </Card>
        );
      case 2:
        return (
            <Card>
                <div className="flex justify-between items-center mb-4 border-b pb-2">
                    <h2 className="text-xl font-semibold">Passo 2: Produtos / Serviços</h2>
                    <Button type="button" onClick={addProduct} variant="secondary">
                        <PlusIcon />
                        Adicionar
                    </Button>
                </div>
                <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                {products.map((product) => (
                    <div key={product.id} className="p-4 border rounded-lg bg-gray-50/80 relative">
                        {products.length > 1 && (
                            <button type="button" onClick={() => removeProduct(product.id)} aria-label="Remover Produto" className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                                <TrashIcon />
                            </button>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="md:col-span-1">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Imagem (Opcional)</label>
                                <div className="mt-1 flex items-center">
                                    {product.image ? (
                                        <img src={product.image} alt="Prévia do produto" className="w-24 h-24 object-cover rounded-md shadow-sm" />
                                    ) : (
                                        <div className="w-24 h-24 bg-gray-200 rounded-md flex items-center justify-center text-gray-400">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
                                        </div>
                                    )}
                                    <input type="file" accept="image/*" className="sr-only" id={`image-${product.id}`} onChange={(e) => handleImageChange(product.id, e)} />
                                    <label htmlFor={`image-${product.id}`} className="ml-4 cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                                        {product.image ? 'Trocar' : 'Enviar'}
                                    </label>
                                </div>
                            </div>
                            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input label="Nome do Produto" value={product.name} onChange={(e) => handleProductChange(product.id, 'name', e.target.value)} placeholder="Ex: Pão de Fermentação Natural" required />
                                <Input label="Preço" value={product.price} onChange={(e) => handleProductChange(product.id, 'price', e.target.value)} placeholder="Ex: 25,50" required />
                            </div>
                        </div>
                        <div className="mt-4">
                            <Textarea label="Descrição (Opcional)" value={product.description || ''} onChange={(e) => handleProductChange(product.id, 'description', e.target.value)} placeholder="Ingredientes, tamanho, etc." />
                        </div>
                    </div>
                ))}
                </div>
            </Card>
        );
        case 3:
            return (
                <Card>
                    <h2 className="text-xl font-semibold mb-4 text-center">Passo 3: Quase lá!</h2>
                    <p className="text-center text-gray-600 mb-6">Tudo pronto para {isEditing ? 'atualizar seu catálogo' : 'criar seu catálogo'}. Clique no botão abaixo para {isEditing ? 'salvar as alterações' : 'gerar seus links'}.</p>
                    {!isEditing && (
                        <div className="bg-primary-50 border-l-4 border-primary-500 text-primary-800 p-4 rounded-md mb-6">
                            <p className="font-semibold">Importante:</p>
                            <p className="text-sm">Após a publicação, você receberá um link de edição exclusivo. Guarde este link em um local seguro, pois ele é a única forma de alterar seu catálogo no futuro.</p>
                        </div>
                    )}
                </Card>
            )
      default:
        return null;
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{isEditing ? 'Editar Catálogo' : 'Crie um Catálogo Digital em Minutos'}</h1>
        <p className="mt-2 text-lg text-gray-600">{isEditing ? 'Altere as informações abaixo para atualizar sua vitrine.' : 'Siga os passos para gerar um link profissional para seu negócio.'}</p>
      </div>

       <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
          <div className="bg-primary-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }}></div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        {renderStep()}

        {error && <p className="text-red-500 text-sm text-center font-medium bg-red-50 p-3 rounded-md">{error}</p>}
        
        <div className="flex justify-between items-center">
            {step > 1 ? (
                <Button type="button" variant="secondary" onClick={handlePrevStep}>Voltar</Button>
            ) : <div></div>}
            {step < 3 ? (
                 <Button type="button" size="md" onClick={handleNextStep}>Avançar</Button>
            ) : (
                <Button type="submit" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (isEditing ? 'Salvando...' : 'Publicando...') : (isEditing ? 'Salvar Alterações' : 'Publicar Catálogo')}
                </Button>
            )}
        </div>
      </form>
    </div>
  );
};

export default MakerForm;