import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import CheckIcon from './icons/CheckIcon';
import StarIcon from './icons/StarIcon';

const PlanFeature: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="flex items-start">
    <CheckIcon className="h-5 w-5 text-primary-500 mr-2 flex-shrink-0 mt-0.5" />
    <span className="text-gray-600">{children}</span>
  </li>
);

const PlansPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">Planos e Preços</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
          Comece de graça e evolua conforme sua necessidade. Escolha o plano perfeito para você ou para os negócios que você ajuda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Plano Gratuito */}
        <Card className="flex flex-col h-full">
          <div className="flex-grow">
            <h2 className="text-2xl font-bold">Gratuito</h2>
            <p className="text-gray-500 mt-2">Para começar e validar sua ideia.</p>
            <p className="mt-6">
              <span className="text-4xl font-extrabold">R$0</span>
              <span className="text-base font-medium text-gray-500">/para sempre</span>
            </p>
            <ul className="mt-6 space-y-4">
              <PlanFeature>1 vitrine ativa</PlanFeature>
              <PlanFeature>Até 10 produtos</PlanFeature>
              <PlanFeature>Link <span className="font-mono bg-gray-100 p-1 rounded">locallink.app/@nome-123</span></PlanFeature>
              <PlanFeature>Marca d'água discreta</PlanFeature>
            </ul>
          </div>
          <div className="mt-8">
            <Button variant="secondary" className="w-full">Começar Agora</Button>
          </div>
        </Card>

        {/* Plano PRO */}
        <div className="relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <StarIcon className="w-4 h-4" />
                    MAIS POPULAR
                </div>
            </div>
            <Card className="border-2 border-primary-600 flex flex-col h-full">
            <div className="flex-grow">
                <h2 className="text-2xl font-bold text-primary-700">PRO</h2>
                <p className="text-gray-500 mt-2">Para freelancers e makers que gerenciam vários clientes.</p>
                <p className="mt-6">
                <span className="text-4xl font-extrabold">R$19</span>
                <span className="text-base font-medium text-gray-500">/mês</span>
                </p>
                <ul className="mt-6 space-y-4">
                <PlanFeature>5 vitrines simultâneas</PlanFeature>
                <PlanFeature>Produtos ilimitados</PlanFeature>
                <PlanFeature>Remove a marca d'água</PlanFeature>
                <PlanFeature>Analytics básico (visitas, cliques)</PlanFeature>
                <PlanFeature>Escolha de cores e tema</PlanFeature>
                <PlanFeature>Links permanentes</PlanFeature>
                <PlanFeature>QR Code personalizado</PlanFeature>
                </ul>
            </div>
            <div className="mt-8">
                <Button className="w-full">Fazer Upgrade para PRO</Button>
            </div>
            </Card>
        </div>

        {/* Plano MAKER */}
        <Card className="flex flex-col h-full">
          <div className="flex-grow">
            <h2 className="text-2xl font-bold">MAKER</h2>
            <p className="text-gray-500 mt-2">Para agências e projetos sociais que precisam de escala.</p>
            <p className="mt-6">
              <span className="text-4xl font-extrabold">R$49</span>
              <span className="text-base font-medium text-gray-500">/mês</span>
            </p>
            <ul className="mt-6 space-y-4">
              <PlanFeature>20 vitrines simultâneas</PlanFeature>
              <PlanFeature>White-label (sua marca)</PlanFeature>
              <PlanFeature>Analytics avançado</PlanFeature>
              <PlanFeature>API de integração</PlanFeature>
              <PlanFeature>Subdomínio customizado</PlanFeature>
              <PlanFeature>Suporte prioritário</PlanFeature>
            </ul>
          </div>
          <div className="mt-8">
            <Button variant="secondary" className="w-full">Contratar Maker</Button>
          </div>
        </Card>
      </div>

       <div className="text-center mt-16">
            <h3 className="text-xl font-bold">Precisa de mais?</h3>
            <p className="text-gray-600 mt-2">
                Temos planos institucionais para ONGs, Prefeituras e Sebrae. <a href="mailto:parcerias@locallink.app" className="text-primary-600 font-semibold hover:underline">Fale conosco</a>.
            </p>
        </div>
    </div>
  );
};

export default PlansPage;
