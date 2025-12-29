/**
 * Composant d'affichage des comptes avec Apollo Client.
 */
import React from 'react';
import { useQuery } from '@apollo/client';
import { OBTENIR_TOUS_COMPTES } from '../graphql/queries';

// Formateur de nombres pour l'affichage monétaire
const formaterMontant = (valeur) => {
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    minimumFractionDigits: 2
  }).format(valeur);
};

// Badge coloré selon le type de compte
const BadgeType = ({ categorie }) => {
  const couleurs = {
    EPARGNE: { bg: 'bg-green-100', text: 'text-green-800', label: 'Épargne' },
    COURANT: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Courant' }
  };

  const style = couleurs[categorie] || { bg: 'bg-gray-100', text: 'text-gray-800', label: categorie };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${style.bg} ${style.text}`}>
      {style.label}
    </span>
  );
};

// Carte individuelle pour un compte
const CarteCompte = ({ donnees }) => (
  <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
    <div className="flex justify-between items-start mb-3">
      <span className="text-gray-500 text-sm">Compte #{donnees.id}</span>
      <BadgeType categorie={donnees.type} />
    </div>

    <div className="text-2xl font-bold text-gray-900 mb-2">
      {formaterMontant(donnees.solde)}
    </div>

    <div className="text-sm text-gray-500">
      Ouvert le {new Date(donnees.dateCreation).toLocaleDateString('fr-FR')}
    </div>
  </div>
);

// Composant principal
const CompteList = () => {
  const { loading: enChargement, error: erreur, data: donnees, refetch } = useQuery(OBTENIR_TOUS_COMPTES);

  if (enChargement) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (erreur) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-4">
        <h3 className="text-red-800 font-medium">Erreur de chargement</h3>
        <p className="text-red-600 text-sm mt-1">{erreur.message}</p>
        <button
          onClick={() => refetch()}
          className="mt-3 px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200"
        >
          Réessayer
        </button>
      </div>
    );
  }

  const listeComptes = donnees?.allComptes || [];
  const soldeTotal = listeComptes.reduce((acc, c) => acc + c.solde, 0);

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Mes Comptes</h1>
        <div className="text-right">
          <span className="text-sm text-gray-500">Solde total</span>
          <div className="text-xl font-semibold text-green-600">
            {formaterMontant(soldeTotal)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {listeComptes.map((compte) => (
          <CarteCompte key={compte.id} donnees={compte} />
        ))}
      </div>

      {listeComptes.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Aucun compte trouvé
        </div>
      )}
    </div>
  );
};

export default CompteList;