// src/lib/types/database.types.ts
// Database modellari uchun types

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          full_name: string
          phone: string
          email: string | null
          username: string
          store_name: string
          plan_type: 'free' | 'plus' | 'pro' | 'FREE' | 'PLUS' | 'PRO' | string
          plan_expires_at: string | null
          subscription_status?: string | null
          subscription_expires_at?: string | null
          last_payment_date?: string | null
          is_active: boolean
          is_admin: boolean
          phone_verified: boolean
          sms_enabled: boolean
          push_enabled: boolean
          language: string
          locale_settings: Json
          deletion_requested_at: string | null
          deletion_reason: string | null
          auth_id: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          full_name: string
          phone: string
          email?: string | null
          username: string
          store_name: string
          plan_type?: 'free' | 'plus' | 'pro' | 'FREE' | 'PLUS' | 'PRO' | string
          plan_expires_at?: string | null
          subscription_status?: string | null
          subscription_expires_at?: string | null
          last_payment_date?: string | null
          is_active?: boolean
          is_admin?: boolean
          phone_verified?: boolean
          sms_enabled?: boolean
          push_enabled?: boolean
          language?: string
          locale_settings?: Json
          deletion_requested_at?: string | null
          deletion_reason?: string | null
          auth_id?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          full_name?: string
          phone?: string
          email?: string | null
          username?: string
          store_name?: string
          plan_type?: 'free' | 'plus' | 'pro' | 'FREE' | 'PLUS' | 'PRO' | string
          plan_expires_at?: string | null
          subscription_status?: string | null
          subscription_expires_at?: string | null
          last_payment_date?: string | null
          is_active?: boolean
          is_admin?: boolean
          phone_verified?: boolean
          sms_enabled?: boolean
          push_enabled?: boolean
          language?: string
          locale_settings?: Json
          deletion_requested_at?: string | null
          deletion_reason?: string | null
          auth_id?: string | null
        }
      }
      folders: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          user_id: string
          name: string
          order_index: number
          is_default: boolean
          color: string
          icon: string
          version: number
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id: string
          name: string
          order_index?: number
          is_default?: boolean
          color?: string
          icon?: string
          version?: number
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id?: string
          name?: string
          order_index?: number
          is_default?: boolean
          color?: string
          icon?: string
          version?: number
        }
      }
      debts: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          user_id: string
          folder_id: string | null
          debtor_name: string
          debtor_phone: string
          amount: number
          paid_amount: number
          remaining_amount?: number // computed
          debt_date: string
          due_date: string | null
          status: 'pending' | 'paid' | 'overdue' | 'blacklisted' | 'deleted'
          note: string | null
          order_index: number
          reminder_sent: boolean
          last_reminder_at: string | null
          deleted_at: string | null
          version: number
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id: string
          folder_id?: string | null
          debtor_name: string
          debtor_phone: string
          amount: number
          paid_amount?: number
          debt_date?: string
          due_date?: string | null
          status?: 'pending' | 'paid' | 'overdue' | 'blacklisted' | 'deleted'
          note?: string | null
          order_index?: number
          reminder_sent?: boolean
          last_reminder_at?: string | null
          deleted_at?: string | null
          version?: number
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id?: string
          folder_id?: string | null
          debtor_name?: string
          debtor_phone?: string
          amount?: number
          paid_amount?: number
          debt_date?: string
          due_date?: string | null
          status?: 'pending' | 'paid' | 'overdue' | 'blacklisted' | 'deleted'
          note?: string | null
          order_index?: number
          reminder_sent?: boolean
          last_reminder_at?: string | null
          deleted_at?: string | null
          version?: number
        }
      }
      payments: {
        Row: {
          id: string
          created_at: string
          debt_id: string
          amount: number
          payment_date: string
          note: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          debt_id: string
          amount: number
          payment_date?: string
          note?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          debt_id?: string
          amount?: number
          payment_date?: string
          note?: string | null
        }
      }
      sms_credits: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          user_id: string
          balance: number
          total_purchased: number
          total_used: number
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id: string
          balance?: number
          total_purchased?: number
          total_used?: number
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id?: string
          balance?: number
          total_purchased?: number
          total_used?: number
        }
      }
      payment_transactions: {
        Row: {
          id: string
          created_at: string
          completed_at: string | null
          user_id: string
          provider: 'click' | 'payme' | 'uzum' | string
          amount: number
          status: 'pending' | 'completed' | 'cancelled' | 'failed' | string
          external_id: string
          external_data: Json
        }
        Insert: {
          id?: string
          created_at?: string
          completed_at?: string | null
          user_id: string
          provider: 'click' | 'payme' | 'uzum' | string
          amount: number
          status?: 'pending' | 'completed' | 'cancelled' | 'failed' | string
          external_id: string
          external_data?: Json
        }
        Update: {
          id?: string
          created_at?: string
          completed_at?: string | null
          user_id?: string
          provider?: 'click' | 'payme' | 'uzum' | string
          amount?: number
          status?: 'pending' | 'completed' | 'cancelled' | 'failed' | string
          external_id?: string
          external_data?: Json
        }
      }
      subscriptions: {
        Row: {
          id: string
          created_at: string
          user_id: string
          plan_type: string
          billing_cycle: string
          status: 'active' | 'expired' | 'cancelled' | string
          amount: number
          currency: string
          payment_provider: string
          payment_transaction_id: string | null
          started_at: string
          expires_at: string
        }
        Insert: {
          id?: string
          created_at?: string
          user_id: string
          plan_type: string
          billing_cycle?: string
          status?: 'active' | 'expired' | 'cancelled' | string
          amount: number
          currency?: string
          payment_provider: string
          payment_transaction_id?: string | null
          started_at?: string
          expires_at: string
        }
        Update: {
          id?: string
          created_at?: string
          user_id?: string
          plan_type?: string
          billing_cycle?: string
          status?: 'active' | 'expired' | 'cancelled' | string
          amount?: number
          currency?: string
          payment_provider?: string
          payment_transaction_id?: string | null
          started_at?: string
          expires_at?: string
        }
      }
      activity_logs: {
        Row: {
          id: string
          created_at: string
          user_id: string
          action: string
          entity_type: string
          entity_id?: string | null
          metadata: Json
        }
        Insert: {
          id?: string
          created_at?: string
          user_id: string
          action: string
          entity_type: string
          entity_id?: string | null
          metadata?: Json
        }
        Update: {
          id?: string
          created_at?: string
          user_id?: string
          action?: string
          entity_type?: string
          entity_id?: string | null
          metadata?: Json
        }
      }
      sms_credit_purchases: {
        Row: {
          id: string
          created_at: string
          user_id: string
          credits: number
          amount: number
        }
        Insert: {
          id?: string
          created_at?: string
          user_id: string
          credits: number
          amount: number
        }
        Update: {
          id?: string
          created_at?: string
          user_id?: string
          credits?: number
          amount?: number
        }
      }
      sms_usage_log: {
        Row: {
          id: string
          created_at: string
          user_id: string
          debt_id: string | null
          recipient_phone: string
          message: string
          credits_used: number
          status: string
          external_id: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          user_id: string
          debt_id?: string | null
          recipient_phone: string
          message: string
          credits_used?: number
          status?: string
          external_id?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          user_id?: string
          debt_id?: string | null
          recipient_phone?: string
          message?: string
          credits_used?: number
          status?: string
          external_id?: string | null
        }
      }
      debtor_telegram_links: {
        Row: {
          id: string
          phone: string
          telegram_chat_id: string
          telegram_username: string | null
          full_name: string | null
          notifications_enabled: boolean
          linked_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          phone: string
          telegram_chat_id: string
          telegram_username?: string | null
          full_name?: string | null
          notifications_enabled?: boolean
          linked_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          phone?: string
          telegram_chat_id?: string
          telegram_username?: string | null
          full_name?: string | null
          notifications_enabled?: boolean
          linked_at?: string
          updated_at?: string
        }
      }
    }
  }
}

// Helper types
export type User = Database['public']['Tables']['users']['Row']
export type Folder = Database['public']['Tables']['folders']['Row']
export type Debt = Database['public']['Tables']['debts']['Row']
export type Payment = Database['public']['Tables']['payments']['Row']
export type SMSCredit = Database['public']['Tables']['sms_credits']['Row']
export type PaymentTransaction = Database['public']['Tables']['payment_transactions']['Row']
export type Subscription = Database['public']['Tables']['subscriptions']['Row']
export type ActivityLog = Database['public']['Tables']['activity_logs']['Row']
export type DebtorTelegramLink = Database['public']['Tables']['debtor_telegram_links']['Row']

// Insert types
export type UserInsert = Database['public']['Tables']['users']['Insert']
export type FolderInsert = Database['public']['Tables']['folders']['Insert']
export type DebtInsert = Database['public']['Tables']['debts']['Insert']
export type PaymentInsert = Database['public']['Tables']['payments']['Insert']
export type PaymentTransactionInsert = Database['public']['Tables']['payment_transactions']['Insert']
export type SubscriptionInsert = Database['public']['Tables']['subscriptions']['Insert']

// Update types
export type UserUpdate = Database['public']['Tables']['users']['Update']
export type FolderUpdate = Database['public']['Tables']['folders']['Update']
export type DebtUpdate = Database['public']['Tables']['debts']['Update']
export type PaymentUpdate = Database['public']['Tables']['payments']['Update']
export type PaymentTransactionUpdate = Database['public']['Tables']['payment_transactions']['Update']
export type SubscriptionUpdate = Database['public']['Tables']['subscriptions']['Update']