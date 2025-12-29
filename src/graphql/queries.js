/**
 * Définitions des requêtes GraphQL pour l'application bancaire.
 * Utilise gql pour parser les requêtes en AST.
 */
import { gql } from '@apollo/client';

// Requête pour récupérer tous les comptes avec leurs détails
export const OBTENIR_TOUS_COMPTES = gql`
  query ObtenirTousLesComptes {
    allComptes {
      id
      solde
      type
      dateCreation
    }
  }
`;

// Requête pour un compte spécifique par son identifiant
export const OBTENIR_COMPTE_PAR_ID = gql`
  query ObtenirCompteParId($identifiant: ID!) {
    compteById(id: $identifiant) {
      id
      solde
      type
      dateCreation
    }
  }
`;

// Requête pour filtrer les comptes par catégorie
export const COMPTES_PAR_CATEGORIE = gql`
  query ComptesParCategorie($categorie: TypeCompte!) {
    comptesParType(type: $categorie) {
      id
      solde
      dateCreation
    }
  }
`;

// Requête pour obtenir les statistiques globales
export const STATISTIQUES_COMPTES = gql`
  query StatistiquesComptes {
    totalSolde {
      count
      sum
      average
      max
      min
    }
  }
`;

// Alias pour compatibilité avec ancien code
export const GET_ALL_COMPTES = OBTENIR_TOUS_COMPTES;
export const GET_COMPTE_BY_ID = OBTENIR_COMPTE_PAR_ID;