/**
 * Mutations GraphQL pour modifier les données bancaires.
 */
import { gql } from '@apollo/client';

// Créer un nouveau compte bancaire
export const CREER_COMPTE = gql`
  mutation CreerCompte($donnees: CompteRequest!) {
    saveCompte(compte: $donnees) {
      id
      solde
      type
      dateCreation
    }
  }
`;

// Supprimer un compte existant
export const SUPPRIMER_COMPTE = gql`
  mutation SupprimerCompte($identifiant: ID!) {
    supprimerCompte(id: $identifiant)
  }
`;

// Créditer un compte (ajouter de l'argent)
export const CREDITER_COMPTE = gql`
  mutation CrediterCompte($identifiant: ID!, $montant: Float!) {
    crediterCompte(id: $identifiant, montant: $montant) {
      id
      solde
    }
  }
`;

// Débiter un compte (retirer de l'argent)
export const DEBITER_COMPTE = gql`
  mutation DebiterCompte($identifiant: ID!, $montant: Float!) {
    debiterCompte(id: $identifiant, montant: $montant) {
      id
      solde
    }
  }
`;

// Alias pour compatibilité
export const SAVE_COMPTE = CREER_COMPTE;