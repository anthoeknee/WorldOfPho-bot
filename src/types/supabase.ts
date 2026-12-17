export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      account_badges: {
        Row: {
          account_id: string
          badge_id: string
          granted_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          badge_id: string
          granted_at?: string
        }
        Update: {
          account_id?: string
          badge_id?: string
          granted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_badges_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      account_missions: {
        Row: {
          account_id: string
          assigned_at: string
          baseline_count: number
          claimed: boolean
          claimed_at: string | null
          expires_at: string
          id: string
          slot: number
          template_id: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          assigned_at?: string
          baseline_count?: number
          claimed?: boolean
          claimed_at?: string | null
          expires_at: string
          id?: string
          slot: number
          template_id: string
        }
        Update: {
          account_id?: string
          assigned_at?: string
          baseline_count?: number
          claimed?: boolean
          claimed_at?: string | null
          expires_at?: string
          id?: string
          slot?: number
          template_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_missions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "account_missions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "mission_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      accounts: {
        Row: {
          benjamin_balance: number
          clam_level: number
          created_at: string
          device_hash: string
          horseshoe_copper_level: number
          horseshoe_iron_level: number
          id: string
          listings_created: number
          mission_boost_until: string | null
          money_gun_last_claim_at: string | null
          money_gun_level: number
          money_gun_owned: boolean
          prestige_stable_level: number
          prestige_training_level: number
          recovery_hash: string
          token_balance: number
          username: string
        }
        ComputedFields: never
        Insert: {
          benjamin_balance?: number
          clam_level?: number
          created_at?: string
          device_hash: string
          horseshoe_copper_level?: number
          horseshoe_iron_level?: number
          id?: string
          listings_created?: number
          mission_boost_until?: string | null
          money_gun_last_claim_at?: string | null
          money_gun_level?: number
          money_gun_owned?: boolean
          prestige_stable_level?: number
          prestige_training_level?: number
          recovery_hash: string
          token_balance?: number
          username: string
        }
        Update: {
          benjamin_balance?: number
          clam_level?: number
          created_at?: string
          device_hash?: string
          horseshoe_copper_level?: number
          horseshoe_iron_level?: number
          id?: string
          listings_created?: number
          mission_boost_until?: string | null
          money_gun_last_claim_at?: string | null
          money_gun_level?: number
          money_gun_owned?: boolean
          prestige_stable_level?: number
          prestige_training_level?: number
          recovery_hash?: string
          token_balance?: number
          username?: string
        }
        Relationships: []
      }
      bank_token_investments: {
        Row: {
          account_id: string
          claimed: boolean
          claimed_at: string | null
          id: string
          matures_at: string
          months: number
          payout: number
          principal: number
          rate_pct: number
          started_at: string
          total_pct: number
          _bank_inv_json: Json | null
        }
        ComputedFields: "_bank_inv_json"
        Insert: {
          account_id: string
          claimed?: boolean
          claimed_at?: string | null
          id?: string
          matures_at: string
          months: number
          payout: number
          principal: number
          rate_pct: number
          started_at?: string
          total_pct: number
        }
        Update: {
          account_id?: string
          claimed?: boolean
          claimed_at?: string | null
          id?: string
          matures_at?: string
          months?: number
          payout?: number
          principal?: number
          rate_pct?: number
          started_at?: string
          total_pct?: number
        }
        Relationships: [
          {
            foreignKeyName: "bank_token_investments_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      benjamin_ledger: {
        Row: {
          account_id: string
          created_at: string
          delta: number
          id: string
          reason: string
          ref_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          created_at?: string
          delta: number
          id?: string
          reason: string
          ref_id?: string | null
        }
        Update: {
          account_id?: string
          created_at?: string
          delta?: number
          id?: string
          reason?: string
          ref_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "benjamin_ledger_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      bets: {
        Row: {
          account_id: string
          created_at: string
          currency: string
          id: string
          lane: number
          odds: number
          payout: number
          race_id: string
          settled: boolean
          stake: number
          won: boolean
        }
        ComputedFields: never
        Insert: {
          account_id: string
          created_at?: string
          currency: string
          id?: string
          lane: number
          odds: number
          payout?: number
          race_id: string
          settled?: boolean
          stake: number
          won?: boolean
        }
        Update: {
          account_id?: string
          created_at?: string
          currency?: string
          id?: string
          lane?: number
          odds?: number
          payout?: number
          race_id?: string
          settled?: boolean
          stake?: number
          won?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "bets_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bets_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "races"
            referencedColumns: ["id"]
          },
        ]
      }
      clam_dividends: {
        Row: {
          account_id: string
          amount: number
          created_at: string
          id: string
          idx: number
          month_end: string
          stock: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          amount: number
          created_at?: string
          id?: string
          idx: number
          month_end: string
          stock: string
        }
        Update: {
          account_id?: string
          amount?: number
          created_at?: string
          id?: string
          idx?: number
          month_end?: string
          stock?: string
        }
        Relationships: [
          {
            foreignKeyName: "clam_dividends_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      clam_month_counts: {
        Row: {
          cnt: number
          month_end: string
          stock: string
        }
        ComputedFields: never
        Insert: {
          cnt: number
          month_end: string
          stock: string
        }
        Update: {
          cnt?: number
          month_end?: string
          stock?: string
        }
        Relationships: []
      }
      clam_positions: {
        Row: {
          account_id: string
          accrued_at: string
          entry_count: number
          month_start: string
          principal: number
          stock: string
          token_seconds: number
        }
        ComputedFields: never
        Insert: {
          account_id: string
          accrued_at?: string
          entry_count?: number
          month_start?: string
          principal?: number
          stock: string
          token_seconds?: number
        }
        Update: {
          account_id?: string
          accrued_at?: string
          entry_count?: number
          month_start?: string
          principal?: number
          stock?: string
          token_seconds?: number
        }
        Relationships: [
          {
            foreignKeyName: "clam_positions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_purchase_counters: {
        Row: {
          buyer_id: string
          day: string
          listing_id: string
          qty_bought: number
        }
        ComputedFields: never
        Insert: {
          buyer_id: string
          day?: string
          listing_id: string
          qty_bought?: number
        }
        Update: {
          buyer_id?: string
          day?: string
          listing_id?: string
          qty_bought?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_purchase_counters_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_purchase_counters_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      discord_guild_channels: {
        Row: {
          configured_by: string
          discord_channel_id: string
          discord_guild_id: string
          game_guild_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          configured_by: string
          discord_channel_id: string
          discord_guild_id: string
          game_guild_id?: string
          updated_at?: string
        }
        Update: {
          configured_by?: string
          discord_channel_id?: string
          discord_guild_id?: string
          game_guild_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      discord_link_codes: {
        Row: {
          account_id: string
          code: string
          expires_at: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          code: string
          expires_at: string
          used_at?: string | null
        }
        Update: {
          account_id?: string
          code?: string
          expires_at?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "discord_link_codes_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      discord_links: {
        Row: {
          account_id: string
          discord_user_id: string
          linked_at: string
          notifications_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          account_id: string
          discord_user_id: string
          linked_at?: string
          notifications_enabled?: boolean
        }
        Update: {
          account_id?: string
          discord_user_id?: string
          linked_at?: string
          notifications_enabled?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "discord_links_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: true
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      escrow: {
        Row: {
          account_id: string
          item_key: string
          quantity: number
        }
        ComputedFields: never
        Insert: {
          account_id: string
          item_key: string
          quantity?: number
        }
        Update: {
          account_id?: string
          item_key?: string
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "escrow_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      game_admins: {
        Row: {
          account_id: string
          added_at: string
          note: string
          scopes: string[]
        }
        ComputedFields: never
        Insert: {
          account_id: string
          added_at?: string
          note?: string
          scopes?: string[]
        }
        Update: {
          account_id?: string
          added_at?: string
          note?: string
          scopes?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "game_admins_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: true
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_contribution_items: {
        Row: {
          account_id: string
          amount: number
          item_key: string
          mission_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          amount?: number
          item_key: string
          mission_id: string
          updated_at?: string
        }
        Update: {
          account_id?: string
          amount?: number
          item_key?: string
          mission_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_contribution_items_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_contribution_items_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "guild_missions"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_contributions: {
        Row: {
          account_id: string
          amount: number
          id: string
          mission_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          amount?: number
          id?: string
          mission_id: string
          updated_at?: string
        }
        Update: {
          account_id?: string
          amount?: number
          id?: string
          mission_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_contributions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_contributions_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "guild_missions"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_events: {
        Row: {
          created_at: string
          description: string | null
          event_type: string | null
          guild_id: string
          guild_name: string | null
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          event_type?: string | null
          guild_id?: string
          guild_name?: string | null
          id?: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_type?: string | null
          guild_id?: string
          guild_name?: string | null
          id?: string
          title?: string
        }
        Relationships: []
      }
      guild_garden_cells: {
        Row: {
          col: number
          guild_id: string
          id: string
          plant_time: number
          plant_type: number
          planted_by: string | null
          row: number
        }
        ComputedFields: never
        Insert: {
          col: number
          guild_id: string
          id?: string
          plant_time: number
          plant_type: number
          planted_by?: string | null
          row: number
        }
        Update: {
          col?: number
          guild_id?: string
          id?: string
          plant_time?: number
          plant_type?: number
          planted_by?: string | null
          row?: number
        }
        Relationships: [
          {
            foreignKeyName: "guild_garden_cells_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_garden_cells_planted_by_fkey"
            columns: ["planted_by"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_jewelry_inventory: {
        Row: {
          guild_id: string
          item_key: string
          quantity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          guild_id: string
          item_key: string
          quantity?: number
          updated_at?: string
        }
        Update: {
          guild_id?: string
          item_key?: string
          quantity?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_jewelry_inventory_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_link_requests: {
        Row: {
          created_at: string
          id: string
          requesting_guild_id: string
          status: string
          target_guild_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          requesting_guild_id: string
          status?: string
          target_guild_id: string
        }
        Update: {
          created_at?: string
          id?: string
          requesting_guild_id?: string
          status?: string
          target_guild_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_link_requests_requesting_guild_id_fkey"
            columns: ["requesting_guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_link_requests_target_guild_id_fkey"
            columns: ["target_guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_links: {
        Row: {
          guild_a_id: string
          guild_b_id: string
          id: string
          linked_at: string
        }
        ComputedFields: never
        Insert: {
          guild_a_id: string
          guild_b_id: string
          id?: string
          linked_at?: string
        }
        Update: {
          guild_a_id?: string
          guild_b_id?: string
          id?: string
          linked_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_links_guild_a_id_fkey"
            columns: ["guild_a_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_links_guild_b_id_fkey"
            columns: ["guild_b_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_members: {
        Row: {
          account_id: string
          guild_id: string
          id: string
          joined_at: string
          left_at: string | null
          lifetime_upgrade_points: number
          perks_active_at: number | null
          previous_guild_id: string | null
          previous_guild_spec: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          guild_id: string
          id?: string
          joined_at?: string
          left_at?: string | null
          lifetime_upgrade_points?: number
          perks_active_at?: number | null
          previous_guild_id?: string | null
          previous_guild_spec?: string | null
          role?: string
        }
        Update: {
          account_id?: string
          guild_id?: string
          id?: string
          joined_at?: string
          left_at?: string | null
          lifetime_upgrade_points?: number
          perks_active_at?: number | null
          previous_guild_id?: string | null
          previous_guild_spec?: string | null
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_members_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_members_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_mine_cells: {
        Row: {
          col: number
          depth: number
          guild_id: string
          pending_treasure: string
          row: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          col: number
          depth?: number
          guild_id: string
          pending_treasure?: string
          row: number
          updated_at?: string
        }
        Update: {
          col?: number
          depth?: number
          guild_id?: string
          pending_treasure?: string
          row?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_mine_cells_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_missions: {
        Row: {
          base_mission_key: string
          completed_at: string | null
          difficulty: string
          expires_at: string
          guild_id: string
          id: string
          progress: number
          reward_tokens: number
          reward_upgrade_points: number
          spawned_at: string
          status: string
          target: number
        }
        ComputedFields: never
        Insert: {
          base_mission_key: string
          completed_at?: string | null
          difficulty: string
          expires_at?: string
          guild_id: string
          id?: string
          progress?: number
          reward_tokens?: number
          reward_upgrade_points?: number
          spawned_at?: string
          status?: string
          target: number
        }
        Update: {
          base_mission_key?: string
          completed_at?: string | null
          difficulty?: string
          expires_at?: string
          guild_id?: string
          id?: string
          progress?: number
          reward_tokens?: number
          reward_upgrade_points?: number
          spawned_at?: string
          status?: string
          target?: number
        }
        Relationships: [
          {
            foreignKeyName: "guild_missions_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_paddock: {
        Row: {
          deposited_at: string
          guild_id: string
          horse_id: string
          id: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          deposited_at?: string
          guild_id: string
          horse_id: string
          id?: string
          owner_id: string
        }
        Update: {
          deposited_at?: string
          guild_id?: string
          horse_id?: string
          id?: string
          owner_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_paddock_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_paddock_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: true
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_paddock_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_production_queue: {
        Row: {
          enqueued_at: string
          enqueued_by: string | null
          finish_at: string
          guild_id: string
          id: string
          output_item_key: string
          quantity: number
          recipe_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          enqueued_at?: string
          enqueued_by?: string | null
          finish_at: string
          guild_id: string
          id?: string
          output_item_key: string
          quantity?: number
          recipe_id: string
          status?: string
        }
        Update: {
          enqueued_at?: string
          enqueued_by?: string | null
          finish_at?: string
          guild_id?: string
          id?: string
          output_item_key?: string
          quantity?: number
          recipe_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_production_queue_enqueued_by_fkey"
            columns: ["enqueued_by"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_production_queue_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_production_recipes: {
        Row: {
          category: string
          craft_seconds: number
          input_item_key: string
          output_item_key: string
          qty: number
          recipe_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          craft_seconds: number
          input_item_key: string
          output_item_key: string
          qty: number
          recipe_id: string
        }
        Update: {
          category?: string
          craft_seconds?: number
          input_item_key?: string
          output_item_key?: string
          qty?: number
          recipe_id?: string
        }
        Relationships: []
      }
      guild_sale_listings: {
        Row: {
          buyer_id: string | null
          closed_at: string | null
          created_at: string
          floor_price: number
          guild_id: string
          id: string
          price: number
          seller_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          buyer_id?: string | null
          closed_at?: string | null
          created_at?: string
          floor_price: number
          guild_id: string
          id?: string
          price: number
          seller_id: string
          status?: string
        }
        Update: {
          buyer_id?: string | null
          closed_at?: string | null
          created_at?: string
          floor_price?: number
          guild_id?: string
          id?: string
          price?: number
          seller_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_sale_listings_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_sale_listings_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_sale_listings_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_silo: {
        Row: {
          amount: number
          crop_id: string
          guild_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          crop_id: string
          guild_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          crop_id?: string
          guild_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_silo_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_stockpile: {
        Row: {
          amount: number
          guild_id: string
          item_key: string
          reserved: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          guild_id: string
          item_key: string
          reserved?: number
          updated_at?: string
        }
        Update: {
          amount?: number
          guild_id?: string
          item_key?: string
          reserved?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_stockpile_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_store_listings: {
        Row: {
          created_at: string
          guild_id: string
          id: string
          item_key: string
          quantity_remaining: number
          seller_id: string
          status: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          guild_id: string
          id?: string
          item_key: string
          quantity_remaining: number
          seller_id: string
          status?: string
          unit_price: number
        }
        Update: {
          created_at?: string
          guild_id?: string
          id?: string
          item_key?: string
          quantity_remaining?: number
          seller_id?: string
          status?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "guild_store_listings_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_store_listings_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_upgrade_levels: {
        Row: {
          guild_id: string
          level: number
          upgrade_key: string
        }
        ComputedFields: never
        Insert: {
          guild_id: string
          level?: number
          upgrade_key: string
        }
        Update: {
          guild_id?: string
          level?: number
          upgrade_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_upgrade_levels_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_warehouse: {
        Row: {
          amount: number
          guild_id: string
          item_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          guild_id: string
          item_key: string
          updated_at?: string
        }
        Update: {
          amount?: number
          guild_id?: string
          item_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_warehouse_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guilds: {
        Row: {
          bank_balance: number
          capacity: number
          created_at: string
          for_sale_by: string | null
          id: string
          leader_id: string | null
          name: string
          reroll_count: number
          reroll_day: number
          specialization: string
          stockpile_locked: boolean
          upgrade_points: number
        }
        ComputedFields: never
        Insert: {
          bank_balance?: number
          capacity?: number
          created_at?: string
          for_sale_by?: string | null
          id?: string
          leader_id?: string | null
          name: string
          reroll_count?: number
          reroll_day?: number
          specialization: string
          stockpile_locked?: boolean
          upgrade_points?: number
        }
        Update: {
          bank_balance?: number
          capacity?: number
          created_at?: string
          for_sale_by?: string | null
          id?: string
          leader_id?: string | null
          name?: string
          reroll_count?: number
          reroll_day?: number
          specialization?: string
          stockpile_locked?: boolean
          upgrade_points?: number
        }
        Relationships: [
          {
            foreignKeyName: "guilds_for_sale_by_fkey"
            columns: ["for_sale_by"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      horse_listings: {
        Row: {
          buyer_id: string | null
          created_at: string
          horse_id: string
          id: string
          price: number
          seller_id: string
          sold_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          buyer_id?: string | null
          created_at?: string
          horse_id: string
          id?: string
          price: number
          seller_id: string
          sold_at?: string | null
          status?: string
        }
        Update: {
          buyer_id?: string | null
          created_at?: string
          horse_id?: string
          id?: string
          price?: number
          seller_id?: string
          sold_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "horse_listings_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horse_listings_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horse_listings_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      horse_training: {
        Row: {
          horse_id: string
          kind: string
          sessions: number
          trained_day: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          horse_id: string
          kind: string
          sessions?: number
          trained_day: string
          updated_at?: string
        }
        Update: {
          horse_id?: string
          kind?: string
          sessions?: number
          trained_day?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "horse_training_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
        ]
      }
      horses: {
        Row: {
          breed: string
          created_at: string
          endurance: number
          horseshoe: string | null
          id: string
          life: number
          life_cap: number
          name: string
          owner_id: string
          races_run: number
          speed: number
          status: string
          wins: number
        }
        ComputedFields: never
        Insert: {
          breed: string
          created_at?: string
          endurance: number
          horseshoe?: string | null
          id?: string
          life: number
          life_cap: number
          name: string
          owner_id: string
          races_run?: number
          speed: number
          status?: string
          wins?: number
        }
        Update: {
          breed?: string
          created_at?: string
          endurance?: number
          horseshoe?: string | null
          id?: string
          life?: number
          life_cap?: number
          name?: string
          owner_id?: string
          races_run?: number
          speed?: number
          status?: string
          wins?: number
        }
        Relationships: [
          {
            foreignKeyName: "horses_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      listings: {
        Row: {
          created_at: string
          id: string
          item_key: string
          per_buyer_daily_limit: number
          quantity_remaining: number
          seller_id: string
          status: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_key: string
          per_buyer_daily_limit?: number
          quantity_remaining: number
          seller_id: string
          status?: string
          unit_price: number
        }
        Update: {
          created_at?: string
          id?: string
          item_key?: string
          per_buyer_daily_limit?: number
          quantity_remaining?: number
          seller_id?: string
          status?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "listings_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_admins: {
        Row: {
          account_id: string
          created_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          created_at?: string
        }
        Update: {
          account_id?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lucky_admins_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: true
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_prizes: {
        Row: {
          created_at: string
          id: string
          item_key: string
          machine: string
          qty_per_win: number
          slot: number | null
          stock: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_key: string
          machine: string
          qty_per_win: number
          slot?: number | null
          stock?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          item_key?: string
          machine?: string
          qty_per_win?: number
          slot?: number | null
          stock?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      lucky_tokens: {
        Row: {
          account_id: string
          balance: number
          carry: number
          last_sync_ts: number | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          balance?: number
          carry?: number
          last_sync_ts?: number | null
        }
        Update: {
          account_id?: string
          balance?: number
          carry?: number
          last_sync_ts?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lucky_tokens_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: true
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_unlock_bonuses: {
        Row: {
          account_id: string
          granted_at: string
          tier: number
        }
        ComputedFields: never
        Insert: {
          account_id: string
          granted_at?: string
          tier: number
        }
        Update: {
          account_id?: string
          granted_at?: string
          tier?: number
        }
        Relationships: [
          {
            foreignKeyName: "lucky_unlock_bonuses_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_wins: {
        Row: {
          account_id: string
          claimed: boolean
          created_at: string
          id: string
          item_key: string
          machine: string
          qty: number
        }
        ComputedFields: never
        Insert: {
          account_id: string
          claimed?: boolean
          created_at?: string
          id?: string
          item_key: string
          machine: string
          qty: number
        }
        Update: {
          account_id?: string
          claimed?: boolean
          created_at?: string
          id?: string
          item_key?: string
          machine?: string
          qty?: number
        }
        Relationships: [
          {
            foreignKeyName: "lucky_wins_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_progress: {
        Row: {
          account_id: string
          claimed: boolean
          claimed_at: string | null
          mission_id: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          claimed?: boolean
          claimed_at?: string | null
          mission_id: string
        }
        Update: {
          account_id?: string
          claimed?: boolean
          claimed_at?: string | null
          mission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mission_progress_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mission_progress_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "online_missions"
            referencedColumns: ["id"]
          },
        ]
      }
      mission_templates: {
        Row: {
          created_at: string
          description: string
          id: string
          is_enabled: boolean
          objective_type: string
          reward_tokens: number
          target: number
          title: string
          weight: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          is_enabled?: boolean
          objective_type: string
          reward_tokens?: number
          target?: number
          title: string
          weight?: number
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          is_enabled?: boolean
          objective_type?: string
          reward_tokens?: number
          target?: number
          title?: string
          weight?: number
        }
        Relationships: []
      }
      online_missions: {
        Row: {
          created_at: string
          description: string
          id: string
          is_active: boolean
          objective_type: string
          reward_tokens: number
          target: number
          title: string
          window_end: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          is_active?: boolean
          objective_type: string
          reward_tokens?: number
          target?: number
          title: string
          window_end?: string
          window_start?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          is_active?: boolean
          objective_type?: string
          reward_tokens?: number
          target?: number
          title?: string
          window_end?: string
          window_start?: string
        }
        Relationships: []
      }
      paddock_training: {
        Row: {
          horse_id: string
          kind: string
          sessions: number
          trained_day: string
          trainer_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          horse_id: string
          kind: string
          sessions?: number
          trained_day: string
          trainer_id: string
          updated_at?: string
        }
        Update: {
          horse_id?: string
          kind?: string
          sessions?: number
          trained_day?: string
          trainer_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "paddock_training_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paddock_training_trainer_id_fkey"
            columns: ["trainer_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      price_history_daily: {
        Row: {
          day: string
          item_key: string
          last_at: string
          last_price: number
          max_price: number
          min_price: number
          sum_price_qty: number
          volume: number
        }
        ComputedFields: never
        Insert: {
          day: string
          item_key: string
          last_at?: string
          last_price: number
          max_price: number
          min_price: number
          sum_price_qty?: number
          volume?: number
        }
        Update: {
          day?: string
          item_key?: string
          last_at?: string
          last_price?: number
          max_price?: number
          min_price?: number
          sum_price_qty?: number
          volume?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          account_id: string
          data: NonNullable<Json>
          level: number | null
          lifetime_xp: number | null
          net_worth: number | null
          show_tokens: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          data?: NonNullable<Json>
          level?: number | null
          lifetime_xp?: number | null
          net_worth?: number | null
          show_tokens?: boolean
          updated_at?: string
        }
        Update: {
          account_id?: string
          data?: NonNullable<Json>
          level?: number | null
          lifetime_xp?: number | null
          net_worth?: number | null
          show_tokens?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: true
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_codes: {
        Row: {
          active: boolean
          code: string
          created_at: string
          expires_at: string | null
          label: string
          max_uses: number
          note: string
          reward_payload: NonNullable<Json>
          reward_type: string
          uses_count: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          expires_at?: string | null
          label?: string
          max_uses?: number
          note?: string
          reward_payload?: NonNullable<Json>
          reward_type: string
          uses_count?: number
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          expires_at?: string | null
          label?: string
          max_uses?: number
          note?: string
          reward_payload?: NonNullable<Json>
          reward_type?: string
          uses_count?: number
        }
        Relationships: []
      }
      promo_redemptions: {
        Row: {
          code: string
          id: number
          redeemed_at: string
          redeemer_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          id?: number
          redeemed_at?: string
          redeemer_id: string
          username?: string | null
        }
        Update: {
          code?: string
          id?: number
          redeemed_at?: string
          redeemer_id?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "promo_redemptions_code_fkey"
            columns: ["code"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["code"]
          },
        ]
      }
      purchases: {
        Row: {
          buyer_id: string
          created_at: string
          id: string
          item_key: string
          listing_id: string
          quantity: number
          seller_id: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          buyer_id: string
          created_at?: string
          id?: string
          item_key: string
          listing_id: string
          quantity: number
          seller_id: string
          unit_price: number
        }
        Update: {
          buyer_id?: string
          created_at?: string
          id?: string
          item_key?: string
          listing_id?: string
          quantity?: number
          seller_id?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "purchases_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchases_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchases_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      race_entries: {
        Row: {
          breed: string
          created_at: string
          display_name: string
          endurance: number
          finish_place: number | null
          horse_id: string | null
          id: string
          is_npc: boolean
          lane: number
          life: number
          life_cap: number
          odds: number | null
          owner_id: string | null
          pairing_bonus: boolean
          prize_coins: number
          race_id: string
          speed: number
        }
        ComputedFields: never
        Insert: {
          breed: string
          created_at?: string
          display_name: string
          endurance: number
          finish_place?: number | null
          horse_id?: string | null
          id?: string
          is_npc?: boolean
          lane: number
          life: number
          life_cap?: number
          odds?: number | null
          owner_id?: string | null
          pairing_bonus?: boolean
          prize_coins?: number
          race_id: string
          speed: number
        }
        Update: {
          breed?: string
          created_at?: string
          display_name?: string
          endurance?: number
          finish_place?: number | null
          horse_id?: string | null
          id?: string
          is_npc?: boolean
          lane?: number
          life?: number
          life_cap?: number
          odds?: number | null
          owner_id?: string | null
          pairing_bonus?: boolean
          prize_coins?: number
          race_id?: string
          speed?: number
        }
        Relationships: [
          {
            foreignKeyName: "race_entries_horse_id_fkey"
            columns: ["horse_id"]
            isOneToOne: false
            referencedRelation: "horses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "race_entries_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "race_entries_race_id_fkey"
            columns: ["race_id"]
            isOneToOne: false
            referencedRelation: "races"
            referencedColumns: ["id"]
          },
        ]
      }
      races: {
        Row: {
          bet_closes_at: string | null
          closes_at: string
          created_at: string
          field_size: number
          fill_at: string | null
          id: string
          kind: string
          name: string
          opens_at: string
          prize_breed: string | null
          replay_expires_at: string | null
          resolved_at: string | null
          results_json: Json | null
          run_at: string | null
          seed: number | null
          status: string
          tier: number | null
        }
        ComputedFields: never
        Insert: {
          bet_closes_at?: string | null
          closes_at: string
          created_at?: string
          field_size?: number
          fill_at?: string | null
          id?: string
          kind?: string
          name: string
          opens_at?: string
          prize_breed?: string | null
          replay_expires_at?: string | null
          resolved_at?: string | null
          results_json?: Json | null
          run_at?: string | null
          seed?: number | null
          status?: string
          tier?: number | null
        }
        Update: {
          bet_closes_at?: string | null
          closes_at?: string
          created_at?: string
          field_size?: number
          fill_at?: string | null
          id?: string
          kind?: string
          name?: string
          opens_at?: string
          prize_breed?: string | null
          replay_expires_at?: string | null
          resolved_at?: string | null
          results_json?: Json | null
          run_at?: string | null
          seed?: number | null
          status?: string
          tier?: number | null
        }
        Relationships: []
      }
      save_backups: {
        Row: {
          account_id: string | null
          code: string
          created_at: string
          payload: string
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          code: string
          created_at?: string
          payload: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          account_id?: string | null
          code?: string
          created_at?: string
          payload?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      token_ledger: {
        Row: {
          account_id: string
          created_at: string
          delta: number
          id: string
          reason: string
          ref_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          created_at?: string
          delta: number
          id?: string
          reason: string
          ref_id?: string | null
        }
        Update: {
          account_id?: string
          created_at?: string
          delta?: number
          id?: string
          reason?: string
          ref_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "token_ledger_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      trade_claims: {
        Row: {
          account_id: string
          item_key: string
          quantity: number
        }
        ComputedFields: never
        Insert: {
          account_id: string
          item_key: string
          quantity: number
        }
        Update: {
          account_id?: string
          item_key?: string
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "trade_claims_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      trade_items: {
        Row: {
          account_id: string
          item_key: string
          quantity: number
          trade_id: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          item_key: string
          quantity: number
          trade_id: string
        }
        Update: {
          account_id?: string
          item_key?: string
          quantity?: number
          trade_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trade_items_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trade_items_trade_id_fkey"
            columns: ["trade_id"]
            isOneToOne: false
            referencedRelation: "trades"
            referencedColumns: ["id"]
          },
        ]
      }
      trades: {
        Row: {
          closed_at: string | null
          closed_by: string | null
          created_at: string
          id: string
          initiator_accepted: boolean
          initiator_id: string
          partner_accepted: boolean
          partner_id: string
          status: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          closed_by?: string | null
          created_at?: string
          id?: string
          initiator_accepted?: boolean
          initiator_id: string
          partner_accepted?: boolean
          partner_id: string
          status?: string
          updated_at?: string
          version?: number
        }
        Update: {
          closed_at?: string | null
          closed_by?: string | null
          created_at?: string
          id?: string
          initiator_accepted?: boolean
          initiator_id?: string
          partner_accepted?: boolean
          partner_id?: string
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "trades_initiator_id_fkey"
            columns: ["initiator_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trades_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      untradeable_items: {
        Row: {
          item_key: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          item_key: string
          reason?: string
        }
        Update: {
          item_key?: string
          reason?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _assign_mission_to_slot: {
        Args: { p_account: string; p_slot: number }
        Returns: undefined
      }
      _bank_inv_json: {
        Args: {
          r: Omit<
            Database["public"]["Tables"]["bank_token_investments"]["Row"],
            Database["public"]["Tables"]["bank_token_investments"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      _bank_max_investments: { Args: { p_level: number }; Returns: number }
      _bank_monthly_rate: {
        Args: { p_level: number; p_luck: number }
        Returns: number
      }
      _bank_term_bonus: { Args: { p_months: number }; Returns: number }
      _bank_token_cap: { Args: { p_level: number }; Returns: number }
      _benjamin_grant_cap: { Args: Record<PropertyKey, never>; Returns: number }
      _benjamin_grant_secret: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      _clam_base_rate: { Args: { p_level: number }; Returns: number }
      _clam_bonus_pct: { Args: Record<PropertyKey, never>; Returns: number }
      _clam_count: { Args: { p_stock: string }; Returns: number }
      _clam_month_count: {
        Args: { p_month_end: string; p_stock: string }
        Returns: number
      }
      _clam_note_level: {
        Args: { p_account: string; p_level: number }
        Returns: number
      }
      _clam_settle: {
        Args: { p_account: string; p_stock: string }
        Returns: number
      }
      _clam_state: {
        Args: { p_account: string; p_paid: number }
        Returns: Json
      }
      _clam_stock_level: { Args: { p_stock: string }; Returns: number }
      _clam_stocks: { Args: Record<PropertyKey, never>; Returns: string[] }
      _clam_total_invested: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _complete_guild_mission: {
        Args: { p_mission_id: string }
        Returns: undefined
      }
      _cron_advance_races: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      _distribute_guild_pool: {
        Args: { p_add: number; p_guild_id: string; p_ref: string }
        Returns: number
      }
      _ensure_missions: { Args: { p_account: string }; Returns: undefined }
      _escrow_add: {
        Args: { p_account: string; p_item_key: string; p_qty: number }
        Returns: undefined
      }
      _gen_username: { Args: Record<PropertyKey, never>; Returns: string }
      _guild_active_member: {
        Args: { p_account_id: string }
        Returns: {
          account_id: string
          guild_id: string
          id: string
          joined_at: string
          left_at: string | null
          lifetime_upgrade_points: number
          perks_active_at: number | null
          previous_guild_id: string | null
          previous_guild_spec: string | null
          role: string
        }
        SetofOptions: {
          from: "*"
          to: "guild_members"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      _guild_capacity_for_level: { Args: { p_level: number }; Returns: number }
      _guild_deposit_keys_for_item: {
        Args: { p_item_key: string }
        Returns: string[]
      }
      _guild_distribute_reward: {
        Args: { p_mission_id: string }
        Returns: undefined
      }
      _guild_effective_perks: {
        Args: { p_account_id: string; p_guild_id: string }
        Returns: Json
      }
      _guild_exchange_account: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      _guild_exchange_markup: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _guild_exchange_slots: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _guild_expire_and_refund: {
        Args: { p_guild_id: string }
        Returns: undefined
      }
      _guild_garden_crop_id: { Args: { p_plant_type: number }; Returns: string }
      _guild_garden_grid_size: {
        Args: { p_guild_id: string }
        Returns: {
          grid_cols: number
          grid_rows: number
        }[]
      }
      _guild_garden_harvest_time: {
        Args: { p_plant_type: number }
        Returns: number
      }
      _guild_install_leader: {
        Args: { p_account: string; p_guild_id: string }
        Returns: undefined
      }
      _guild_invested_points: { Args: { p_guild_id: string }; Returns: number }
      _guild_jewelry_add: {
        Args: { p_guild_id: string; p_item_key: string; p_qty: number }
        Returns: undefined
      }
      _guild_links_json: { Args: { p_guild_id: string }; Returns: Json }
      _guild_mine_gem_order: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      _guild_mine_grid_cols: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _guild_mine_grid_rows: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _guild_mine_max_layers: { Args: { p_guild_id: string }; Returns: number }
      _guild_mine_regen_if_done: {
        Args: { p_guild_id: string }
        Returns: undefined
      }
      _guild_mine_roll_treasure: { Args: { p_layer: number }; Returns: string }
      _guild_mine_roll_treasure_at: {
        Args: { p_find: number; p_layer: number }
        Returns: string
      }
      _guild_mission_base_reward: {
        Args: { p_difficulty: string }
        Returns: {
          difficulty: string
          tokens: number
          upgrade_pts: number
        }[]
      }
      _guild_mission_base_target: {
        Args: { p_difficulty: string; p_key: string }
        Returns: number
      }
      _guild_mission_item_price: { Args: { p_key: string }; Returns: number }
      _guild_mission_key_pool: { Args: { p_spec: string }; Returns: string[] }
      _guild_mission_scaled_target: {
        Args: {
          p_base_target: number
          p_difficulty: string
          p_key: string
          p_multiplier: number
        }
        Returns: number
      }
      _guild_mission_upgrade_points: {
        Args: { p_difficulty: string }
        Returns: number
      }
      _guild_perks_active_at: {
        Args: { p_account_id: string; p_new_guild_spec: string }
        Returns: number
      }
      _guild_production_batch_size: {
        Args: { p_guild_id: string }
        Returns: number
      }
      _guild_production_capacity: {
        Args: { p_guild_id: string }
        Returns: number
      }
      _guild_production_parallel: {
        Args: { p_guild_id: string }
        Returns: number
      }
      _guild_reclaim_fee: { Args: Record<PropertyKey, never>; Returns: number }
      _guild_refund_contributions: {
        Args: { p_mission_id: string }
        Returns: undefined
      }
      _guild_reroll_all_missions: {
        Args: { p_guild_id: string }
        Returns: undefined
      }
      _guild_reroll_cost: { Args: { p_used: number }; Returns: number }
      _guild_resolve_account: {
        Args: { p_device_hash: string }
        Returns: string
      }
      _guild_reward_tokens_for: {
        Args: { p_difficulty: string; p_key: string; p_target: number }
        Returns: number
      }
      _guild_sale_min_score: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _guild_sale_quote: {
        Args: { p_guild_id: string }
        Returns: {
          floor_price: number
          levels: number
          points: number
          score: number
        }[]
      }
      _guild_silo_capacity: { Args: { p_guild_id: string }; Returns: number }
      _guild_spec_can_produce: {
        Args: { v_cat: string; v_spec: string }
        Returns: boolean
      }
      _guild_stockpile_add_capped: {
        Args: { p_amount: number; p_guild_id: string; p_item_key: string }
        Returns: undefined
      }
      _guild_stockpile_capacity: {
        Args: { p_guild_id: string }
        Returns: number
      }
      _guild_stockpile_key_ok: {
        Args: { p_item_key: string }
        Returns: boolean
      }
      _guild_upgrade_cost: { Args: { p_level: number }; Returns: number }
      _guild_upgrades_dict: { Args: { p_guild_id: string }; Returns: Json }
      _guild_warehouse_capacity: {
        Args: { p_guild_id: string }
        Returns: number
      }
      _horse_advance_races: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      _horse_breed_stats: {
        Args: { p_breed: string }
        Returns: {
          endurance: number
          life: number
          purchasable: boolean
          speed: number
        }[]
      }
      _horse_feed_restore: { Args: Record<PropertyKey, never>; Returns: number }
      _horse_grant_prize: {
        Args: { p_account: string; p_breed: string; p_label: string }
        Returns: string
      }
      _horse_guild_of: { Args: { p_account: string }; Returns: string }
      _horse_guild_upgrade_level: {
        Args: { p_account: string; p_upgrade_key: string }
        Returns: number
      }
      _horse_horseshoe_bonus_pct: { Args: { p_level: number }; Returns: number }
      _horse_jewelry_bonus_pct: { Args: { p_level: number }; Returns: number }
      _horse_listing_suggested_price: {
        Args: { p_horse_id: string }
        Returns: number
      }
      _horse_prestige_training_bonus: {
        Args: { p_level: number }
        Returns: number
      }
      _horse_record_session: {
        Args: { p_horse_id: string; p_kind: string }
        Returns: number
      }
      _horse_resolve_account: {
        Args: { p_device_hash: string }
        Returns: string
      }
      _horse_resolve_race: { Args: { p_race_id: string }; Returns: undefined }
      _horse_sessions_today: {
        Args: { p_horse_id: string; p_kind: string }
        Returns: number
      }
      _horse_stable_capacity: { Args: { p_account: string }; Returns: number }
      _horse_tie_up_reason: { Args: { p_horse_id: string }; Returns: string }
      _horse_training_cap_for: {
        Args: { p_horse_id: string; p_kind: string }
        Returns: number
      }
      _horse_training_daily_limit: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _horse_training_gain:
        | { Args: { p_cap: number; p_score: number }; Returns: number }
        | { Args: { p_max: number; p_score: number }; Returns: number }
      _horse_training_life_cost: { Args: { p_score: number }; Returns: number }
      _horse_training_resets_at: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _horse_training_session_cap: {
        Args: { p_account: string }
        Returns: number
      }
      _is_jewelry_key: { Args: { p_item_key: string }; Returns: boolean }
      _is_promo_admin: { Args: { p_device_hash: string }; Returns: boolean }
      _item_min_price: { Args: { p_item_key: string }; Returns: number }
      _item_recommended_price: { Args: { p_item_key: string }; Returns: number }
      _jewelry_min_price: { Args: { p_item_key: string }; Returns: number }
      _lucky_accrue: {
        Args: { p_account: string; p_rate_per_day: number }
        Returns: {
          account_id: string
          balance: number
          carry: number
          last_sync_ts: number | null
        }
        SetofOptions: {
          from: "*"
          to: "lucky_tokens"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      _lucky_is_admin: { Args: { p_account: string }; Returns: boolean }
      _lucky_valid_item_key: { Args: { p_key: string }; Returns: boolean }
      _mission_progress_count: {
        Args: { p_account: string; p_objective: string }
        Returns: number
      }
      _money_gun_cap: { Args: { p_level: number }; Returns: number }
      _money_gun_rate_per_hour: { Args: { p_level: number }; Returns: number }
      _race_apply_pairing_bonus: {
        Args: { p_race_id: string }
        Returns: undefined
      }
      _race_betting_hours: { Args: Record<PropertyKey, never>; Returns: number }
      _race_condition_mult: {
        Args: { p_life: number; p_life_cap: number }
        Returns: number
      }
      _race_cup_field_size: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _race_cup_tier_for: { Args: { p_total: number }; Returns: number }
      _race_cup_tiers: {
        Args: Record<PropertyKey, never>
        Returns: {
          first_prize: number
          max_total: number
          min_total: number
          name: string
          prize_breed: string
          tier: number
        }[]
      }
      _race_field_size: { Args: Record<PropertyKey, never>; Returns: number }
      _race_life_cost: { Args: { p_field_size: number }; Returns: number }
      _race_npc_entry_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          breed: string
          endurance: number
          life: number
          speed: number
        }[]
      }
      _race_npc_name: { Args: Record<PropertyKey, never>; Returns: string }
      _race_odds: {
        Args: { p_race_id: string }
        Returns: {
          lane: number
          odds: number
        }[]
      }
      _race_open_cap_hours: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _race_open_target: { Args: Record<PropertyKey, never>; Returns: number }
      _race_pairing_bonus_pct: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _race_registration_minutes: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _race_rng: { Args: { p_seed: number; p_stream: number }; Returns: number }
      _race_run_sim: { Args: { p_race_id: string }; Returns: Json }
      _race_segments: { Args: Record<PropertyKey, never>; Returns: number }
      _record_horse_guild_activity_acct: {
        Args: { p_account: string; p_amount: number; p_base_key: string }
        Returns: undefined
      }
      _record_price_point: {
        Args: {
          p_at?: string
          p_item_key: string
          p_quantity: number
          p_unit_price: number
        }
        Returns: undefined
      }
      _rush_seconds_per_benjamin: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      _spawn_guild_missions: {
        Args: { p_guild_id: string }
        Returns: undefined
      }
      _trade_account: { Args: { p_device_hash: string }; Returns: string }
      _trade_claim_add: {
        Args: { p_account: string; p_item_key: string; p_qty: number }
        Returns: undefined
      }
      _trade_json: {
        Args: {
          p_me: string
          p_trade: Omit<
            Database["public"]["Tables"]["trades"]["Row"],
            Database["public"]["Tables"]["trades"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      _trade_key_ok: { Args: { p_item_key: string }; Returns: string }
      _trade_lock: {
        Args: { p_me: string; p_trade_id: string }
        Returns: {
          closed_at: string | null
          closed_by: string | null
          created_at: string
          id: string
          initiator_accepted: boolean
          initiator_id: string
          partner_accepted: boolean
          partner_id: string
          status: string
          updated_at: string
          version: number
        }
        SetofOptions: {
          from: "*"
          to: "trades"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      _trade_open_count: { Args: { p_account: string }; Returns: number }
      _username_error: { Args: { p_name: string }; Returns: string }
      accept_guild_link: {
        Args: {
          p_device_hash: string
          p_guild_id: string
          p_requesting_guild_id: string
        }
        Returns: Json
      }
      accept_guild_mission: {
        Args: { p_device_hash: string; p_mission_id: string }
        Returns: Json
      }
      activate_mission_boost: {
        Args: { p_device_hash: string; p_recipes?: number }
        Returns: Json
      }
      bank_token_claim: {
        Args: {
          p_active: boolean
          p_device_hash: string
          p_investment_id: string
        }
        Returns: Json
      }
      bank_token_invest: {
        Args: {
          p_active: boolean
          p_amount: number
          p_bank_level: number
          p_device_hash: string
          p_luck: number
          p_months: number
        }
        Returns: Json
      }
      bank_token_list: { Args: { p_device_hash: string }; Returns: Json }
      batch_plant_guild_garden: {
        Args: { p_cells: Json; p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      bot_get_guild_membership: {
        Args: { p_account_id: string }
        Returns: Json
      }
      bot_get_linked_account: {
        Args: { p_discord_user_id: string }
        Returns: Json
      }
      bot_redeem_link_code: {
        Args: { p_code: string; p_discord_user_id: string }
        Returns: Json
      }
      bot_unlink_discord: { Args: { p_discord_user_id: string }; Returns: Json }
      buy_guild: {
        Args: { p_device_hash: string; p_listing_id: string }
        Returns: Json
      }
      buy_guild_front_item: {
        Args: {
          p_device_hash: string
          p_listing_id: string
          p_quantity: number
        }
        Returns: Json
      }
      buy_guild_item: {
        Args: {
          p_device_hash: string
          p_guild_id: string
          p_listing_id: string
          p_quantity: number
        }
        Returns: Json
      }
      buy_horse: {
        Args: { p_breed: string; p_device_hash: string; p_name: string }
        Returns: Json
      }
      buy_horse_listing: {
        Args: { p_device_hash: string; p_listing_id: string }
        Returns: Json
      }
      buy_listing: {
        Args: {
          p_device_hash: string
          p_listing_id: string
          p_quantity: number
        }
        Returns: Json
      }
      buy_money_gun: { Args: { p_device_hash: string }; Returns: Json }
      cancel_guild_listing: {
        Args: { p_device_hash: string; p_listing_id: string }
        Returns: Json
      }
      cancel_horse_listing: {
        Args: { p_device_hash: string; p_listing_id: string }
        Returns: Json
      }
      cancel_listing: {
        Args: { p_device_hash: string; p_listing_id: string }
        Returns: Json
      }
      cancel_listing_partial: {
        Args: {
          p_device_hash: string
          p_listing_id: string
          p_max_return?: number
        }
        Returns: Json
      }
      check_game_admin: {
        Args: { p_device_hash: string; p_scope?: string }
        Returns: Json
      }
      check_username: {
        Args: { p_device_hash: string; p_username: string }
        Returns: Json
      }
      claim_benjamins: { Args: { p_device_hash: string }; Returns: Json }
      claim_escrow:
        | { Args: { p_device_hash: string }; Returns: Json }
        | {
            Args: { p_device_hash: string; p_supported_keys?: string[] }
            Returns: Json
          }
        | {
            Args: {
              p_device_hash: string
              p_seed_space: number
              p_supported_keys: string[]
              p_tile_space: number
            }
            Returns: Json
          }
      claim_guild_reward_xp: {
        Args: { p_device_hash: string; p_since_epoch?: number }
        Returns: Json
      }
      claim_mission: {
        Args: { p_device_hash: string; p_mission_id: string }
        Returns: Json
      }
      clam_invest: {
        Args: {
          p_active: boolean
          p_amount: number
          p_device_hash: string
          p_level: number
          p_stock: string
        }
        Returns: Json
      }
      clam_status: {
        Args: { p_device_hash: string; p_level: number }
        Returns: Json
      }
      clam_withdraw: {
        Args: { p_amount: number; p_device_hash: string; p_stock: string }
        Returns: Json
      }
      collect_production: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      create_discord_link_code: {
        Args: { p_device_hash: string }
        Returns: Json
      }
      create_guild:
        | {
            Args: {
              p_device_hash: string
              p_name: string
              p_specialization: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_capacity?: number
              p_device_hash: string
              p_name: string
              p_specialization: string
            }
            Returns: Json
          }
      create_promo_codes: {
        Args: {
          p_count?: number
          p_expires_at?: string
          p_label?: string
          p_max_uses?: number
          p_note?: string
          p_prefix?: string
          p_reward_payload?: Json
          p_reward_type: string
        }
        Returns: {
          generated_code: string
        }[]
      }
      deposit_silo_to_mission: {
        Args: {
          p_amount: number
          p_crop_id: string
          p_device_hash: string
          p_guild_id: string
        }
        Returns: Json
      }
      deposit_to_paddock: {
        Args: { p_device_hash: string; p_horse_id: string }
        Returns: Json
      }
      deposit_to_stockpile: {
        Args: {
          p_amount: number
          p_device_hash: string
          p_guild_id: string
          p_item_key: string
        }
        Returns: Json
      }
      deposit_warehouse_to_mission: {
        Args: {
          p_amount: number
          p_device_hash: string
          p_guild_id: string
          p_item_key: string
        }
        Returns: Json
      }
      dig_guild_mine: {
        Args: {
          p_col: number
          p_device_hash: string
          p_dig_depth?: number
          p_guild_id: string
          p_row: number
        }
        Returns: Json
      }
      disband_guild: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      distribute_guild_bank: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      download_save_backup: { Args: { p_code: string }; Returns: Json }
      enqueue_production:
        | {
            Args: {
              p_device_hash: string
              p_guild_id: string
              p_recipe_id: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_device_hash: string
              p_guild_id: string
              p_qty?: number
              p_recipe_id: string
            }
            Returns: Json
          }
      equip_horseshoe: {
        Args: { p_device_hash: string; p_horse_id: string; p_type: string }
        Returns: Json
      }
      excavate_guild_mine: {
        Args: {
          p_device_hash: string
          p_dig_depth?: number
          p_guild_id: string
          p_row_count?: number
          p_start_row: number
        }
        Returns: Json
      }
      feed_horse: {
        Args: { p_device_hash: string; p_horse_id: string }
        Returns: Json
      }
      get_benjamin_balance: { Args: { p_device_hash: string }; Returns: Json }
      get_effective_guild_perks: {
        Args: { p_device_hash: string }
        Returns: Json
      }
      get_escrow: { Args: { p_device_hash: string }; Returns: Json }
      get_guild_bank: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      get_guild_creation_cost: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_guild_fronts: {
        Args: { p_device_hash: string; p_limit?: number; p_offset?: number }
        Returns: Json
      }
      get_guild_garden: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      get_guild_jewelry: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      get_guild_leaderboard: {
        Args: { p_device_hash: string; p_limit?: number }
        Returns: Json
      }
      get_guild_mine: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      get_guild_missions: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      get_guild_paddock: { Args: { p_device_hash: string }; Returns: Json }
      get_guild_production: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      get_guild_reroll_status: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      get_guild_sale_quote: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      get_guild_sales: { Args: { p_device_hash: string }; Returns: Json }
      get_guild_stockpile: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      get_guild_store: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      get_horse_market: { Args: { p_device_hash: string }; Returns: Json }
      get_horses: { Args: { p_device_hash: string }; Returns: Json }
      get_listings: { Args: { p_exclude_device_hash?: string }; Returns: Json }
      get_mission_status: { Args: { p_device_hash: string }; Returns: Json }
      get_my_badges: { Args: { p_device_hash: string }; Returns: Json }
      get_my_bets: {
        Args: { p_device_hash: string; p_race_id?: string }
        Returns: Json
      }
      get_my_cup_prizes: { Args: { p_device_hash: string }; Returns: Json }
      get_my_listings: { Args: { p_device_hash: string }; Returns: Json }
      get_online_missions: { Args: Record<PropertyKey, never>; Returns: Json }
      get_player_guild_summary: {
        Args: { p_device_hash: string }
        Returns: Json
      }
      get_player_leaderboard: {
        Args: { p_device_hash: string; p_limit?: number }
        Returns: Json
      }
      get_price_history: {
        Args: { p_days?: number; p_item_key: string }
        Returns: Json
      }
      get_profile: { Args: { p_account_id: string }; Returns: Json }
      get_race_result: {
        Args: { p_device_hash: string; p_race_id: string }
        Returns: Json
      }
      get_races: { Args: { p_device_hash: string }; Returns: Json }
      get_server_time: { Args: Record<PropertyKey, never>; Returns: Json }
      get_top_active_guilds: {
        Args: {
          p_device_hash: string
          p_limit?: number
          p_specialization?: string
        }
        Returns: Json
      }
      get_training_status: { Args: { p_device_hash: string }; Returns: Json }
      grant_badge: {
        Args: { p_account_id: string; p_badge_id: string }
        Returns: Json
      }
      grant_benjamins: {
        Args: { p_amount: number; p_device_hash: string; p_secret: string }
        Returns: Json
      }
      grant_horse: {
        Args: { p_breed: string; p_device_hash: string; p_name?: string }
        Returns: Json
      }
      harvest_guild_garden: {
        Args: {
          p_col: number
          p_device_hash: string
          p_guild_id: string
          p_row: number
        }
        Returns: Json
      }
      is_game_admin: {
        Args: { p_device_hash: string; p_scope?: string }
        Returns: boolean
      }
      join_guild: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      kick_guild_member: {
        Args: { p_device_hash: string; p_guild_id: string; p_target_id: string }
        Returns: Json
      }
      leave_guild: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      list_guild_for_sale: {
        Args: { p_device_hash: string; p_guild_id: string; p_price: number }
        Returns: Json
      }
      list_guild_item: {
        Args: {
          p_device_hash: string
          p_guild_id: string
          p_item_key: string
          p_quantity: number
          p_unit_price: number
        }
        Returns: Json
      }
      list_horse: {
        Args: { p_device_hash: string; p_horse_id: string; p_price: number }
        Returns: Json
      }
      list_item: {
        Args: {
          p_daily_limit?: number
          p_device_hash: string
          p_item_key: string
          p_quantity: number
          p_unit_price: number
        }
        Returns: Json
      }
      list_profiles: {
        Args: {
          p_limit?: number
          p_offset?: number
          p_search?: string
          p_sort?: string
        }
        Returns: Json
      }
      lucky_admin_grant_tokens: {
        Args: { p_amount: number; p_device_hash: string }
        Returns: Json
      }
      lucky_admin_remove_prize: {
        Args: { p_device_hash: string; p_prize_id: string }
        Returns: Json
      }
      lucky_admin_upsert_prize: {
        Args: {
          p_device_hash: string
          p_item_key: string
          p_machine: string
          p_prize_id: string
          p_qty_per_win: number
          p_slot: number
          p_stock: number
        }
        Returns: Json
      }
      lucky_claim_unlock_bonus: {
        Args: { p_device_hash: string; p_tier: number }
        Returns: Json
      }
      lucky_get_prizes: {
        Args: { p_device_hash: string; p_machine: string }
        Returns: Json
      }
      lucky_get_unclaimed: { Args: { p_device_hash: string }; Returns: Json }
      lucky_is_admin: { Args: { p_device_hash: string }; Returns: Json }
      lucky_mark_claimed: {
        Args: { p_device_hash: string; p_win_ids: string[] }
        Returns: Json
      }
      lucky_play: {
        Args: {
          p_claw_hit?: boolean
          p_claw_prize_id?: string
          p_device_hash: string
          p_machine: string
          p_rate_per_day: number
        }
        Returns: Json
      }
      lucky_sync_tokens: {
        Args: { p_device_hash: string; p_rate_per_day: number }
        Returns: Json
      }
      place_bet: {
        Args: {
          p_currency: string
          p_device_hash: string
          p_lane: number
          p_race_id: string
          p_stake: number
        }
        Returns: Json
      }
      plant_guild_garden: {
        Args: {
          p_col: number
          p_device_hash: string
          p_guild_id: string
          p_plant_type: number
          p_row: number
        }
        Returns: Json
      }
      promo_admin_delete: {
        Args: { p_code: string; p_device_hash: string }
        Returns: Json
      }
      promo_admin_list: {
        Args: { p_device_hash: string; p_limit?: number }
        Returns: Json
      }
      promo_admin_set_active: {
        Args: { p_active: boolean; p_code: string; p_device_hash: string }
        Returns: Json
      }
      promo_admin_upsert: {
        Args: {
          p_code: string
          p_device_hash: string
          p_expires_at?: string
          p_label?: string
          p_max_uses?: number
          p_note?: string
          p_reward_payload?: Json
          p_reward_type: string
        }
        Returns: Json
      }
      promo_is_admin: { Args: { p_device_hash: string }; Returns: Json }
      publish_profile: {
        Args: {
          p_data: Json
          p_device_hash: string
          p_level: number
          p_lifetime_xp: number
          p_net_worth: number
          p_show_tokens: boolean
        }
        Returns: Json
      }
      purchase_guild_upgrade: {
        Args: {
          p_device_hash: string
          p_guild_id: string
          p_upgrade_key: string
        }
        Returns: Json
      }
      reclaim_guild: { Args: { p_device_hash: string }; Returns: Json }
      reconcile_account: { Args: { p_device_hash: string }; Returns: Json }
      record_guild_contribution:
        | {
            Args: {
              p_amount: number
              p_base_key: string
              p_device_hash: string
              p_guild_id: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_amount: number
              p_base_key: string
              p_device_hash: string
              p_guild_id: string
              p_item_key?: string
            }
            Returns: Json
          }
      record_horse_guild_activity: {
        Args: { p_amount: number; p_base_key: string; p_device_hash: string }
        Returns: Json
      }
      redeem_promo_code: {
        Args: { p_code: string; p_redeemer_id: string; p_username?: string }
        Returns: Json
      }
      register_account: { Args: { p_device_hash: string }; Returns: Json }
      register_account_with_name: {
        Args: { p_device_hash: string; p_username: string }
        Returns: Json
      }
      register_horse: {
        Args: {
          p_device_hash: string
          p_emerald_level?: number
          p_horse_id: string
          p_horseshoe_level?: number
          p_pink_level?: number
          p_race_id: string
        }
        Returns: Json
      }
      remove_guild_link: {
        Args: {
          p_device_hash: string
          p_guild_id: string
          p_linked_guild_id: string
        }
        Returns: Json
      }
      rename_account: {
        Args: { p_device_hash: string; p_new_username: string }
        Returns: Json
      }
      rename_horse: {
        Args: { p_device_hash: string; p_horse_id: string; p_name: string }
        Returns: Json
      }
      reprice_listings: {
        Args: {
          p_daily_limit?: number
          p_device_hash: string
          p_item_key: string
          p_unit_price: number
        }
        Returns: Json
      }
      request_guild_link: {
        Args: {
          p_device_hash: string
          p_guild_id: string
          p_target_guild_id: string
        }
        Returns: Json
      }
      reroll_guild_mission: {
        Args: {
          p_device_hash: string
          p_guild_id: string
          p_mission_id: string
        }
        Returns: Json
      }
      reserve_stockpile: {
        Args: {
          p_amount: number
          p_device_hash: string
          p_guild_id: string
          p_item_key: string
        }
        Returns: Json
      }
      restore_account: { Args: { p_recovery_code: string }; Returns: Json }
      restore_account_to_device: {
        Args: { p_device_hash: string; p_recovery_code: string }
        Returns: Json
      }
      revoke_badge: {
        Args: { p_account_id: string; p_badge_id: string }
        Returns: Json
      }
      rush_production: {
        Args: {
          p_benjamins: number
          p_device_hash: string
          p_guild_id: string
          p_queue_id: string
        }
        Returns: Json
      }
      search_guilds: {
        Args: {
          p_device_hash: string
          p_query?: string
          p_specialization?: string
        }
        Returns: Json
      }
      sell_guild_to_game: {
        Args: { p_device_hash: string; p_guild_id: string }
        Returns: Json
      }
      sell_horse: {
        Args: { p_device_hash: string; p_horse_id: string }
        Returns: Json
      }
      set_account_badges: {
        Args: { p_account_id: string; p_badge_ids: string[] }
        Returns: Json
      }
      set_horse_prestige: {
        Args: {
          p_copper_level?: number
          p_device_hash: string
          p_iron_level?: number
          p_stable_level: number
          p_training_level: number
        }
        Returns: Json
      }
      set_stockpile_lock: {
        Args: { p_device_hash: string; p_guild_id: string; p_locked: boolean }
        Returns: Json
      }
      spawn_guild_mission: {
        Args: {
          p_device_hash: string
          p_difficulty: string
          p_guild_id: string
        }
        Returns: Json
      }
      trade_add_item: {
        Args: {
          p_device_hash: string
          p_item_key: string
          p_qty: number
          p_trade_id: string
        }
        Returns: Json
      }
      trade_cancel: {
        Args: { p_device_hash: string; p_trade_id: string }
        Returns: Json
      }
      trade_claim_ack: {
        Args: { p_device_hash: string; p_items: Json }
        Returns: Json
      }
      trade_claim_peek: {
        Args: { p_device_hash: string; p_supported_keys: string[] }
        Returns: Json
      }
      trade_list: { Args: { p_device_hash: string }; Returns: Json }
      trade_open: {
        Args: { p_device_hash: string; p_partner_id: string }
        Returns: Json
      }
      trade_remove_item: {
        Args: {
          p_device_hash: string
          p_item_key: string
          p_qty: number
          p_trade_id: string
        }
        Returns: Json
      }
      trade_set_accept: {
        Args: {
          p_accept: boolean
          p_device_hash: string
          p_trade_id: string
          p_version: number
        }
        Returns: Json
      }
      train_horse:
        | {
            Args: {
              p_device_hash: string
              p_horse_id: string
              p_kind: string
              p_score: number
            }
            Returns: Json
          }
        | {
            Args: {
              p_device_hash: string
              p_horse_id: string
              p_kind: string
              p_score: number
              p_train_mult?: number
            }
            Returns: Json
          }
      train_paddock_horse: {
        Args: {
          p_device_hash: string
          p_horse_id: string
          p_kind: string
          p_score: number
        }
        Returns: Json
      }
      transfer_leadership: {
        Args: {
          p_device_hash: string
          p_guild_id: string
          p_new_leader_id: string
        }
        Returns: Json
      }
      upgrade_money_gun: { Args: { p_device_hash: string }; Returns: Json }
      upload_save_backup: {
        Args: { p_account_id?: string; p_payload: string; p_username?: string }
        Returns: Json
      }
      withdraw_from_paddock: {
        Args: { p_device_hash: string; p_horse_id: string }
        Returns: Json
      }
      withdraw_from_stockpile: {
        Args: {
          p_amount: number
          p_device_hash: string
          p_guild_id: string
          p_item_key: string
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
