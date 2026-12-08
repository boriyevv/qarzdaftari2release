// src/app/api/telegram/link/route.ts
// Endpoint for users to manage their Telegram account connection

import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth/middleware'
import { createAdminClient } from '@/lib/supabase/admin'
import { telegramService } from '@/lib/services/telegram.service'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Avtorizatsiyadan o'tilmagan" }, { status: 401 })
    }

    const checkDebtorPhone = request.nextUrl.searchParams.get('check_debtor_phone')
    if (checkDebtorPhone) {
      const adminSupabase = createAdminClient()
      const link = await telegramService.getDebtorLinkByPhone(adminSupabase, checkDebtorPhone)
      return NextResponse.json({
        success: true,
        linked: Boolean(link),
        botUsername: telegramService.botUsername,
      })
    }

    const settings = (user.locale_settings as any) || {}
    const telegramChatId = settings.telegram_chat_id || null
    const telegramUsername = settings.telegram_username || null
    const telegramLinkedAt = settings.telegram_linked_at || null
    const isLinked = Boolean(telegramChatId)
    const reportTime = settings.telegram_daily_report_time || '09:00'
    const reportEnabled = settings.telegram_daily_report_enabled !== false
    const debtorNotifyEnabled = settings.telegram_debtor_notify_enabled !== false

    const botUsername = telegramService.botUsername
    const deepLink = `https://t.me/${botUsername}?start=link_${user.id}`

    return NextResponse.json({
      success: true,
      isLinked,
      telegramChatId,
      telegramUsername,
      telegramLinkedAt,
      reportTime,
      reportEnabled,
      debtorNotifyEnabled,
      botUsername,
      deepLink,
      isBotConfigured: telegramService.isConfigured(),
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Avtorizatsiyadan o'tilmagan" }, { status: 401 })
    }

    const body = await request.json().catch(() => ({}))
    const { action, reportTime, reportEnabled, debtorNotifyEnabled } = body

    const adminSupabase = createAdminClient()

    if (action === 'update_debtor_notify') {
      const enabled = Boolean(debtorNotifyEnabled)
      const currentLocale =
        typeof user.locale_settings === 'object' && user.locale_settings !== null
          ? { ...(user.locale_settings as Record<string, any>) }
          : {}
      currentLocale.telegram_debtor_notify_enabled = enabled

      const { error } = await adminSupabase
        .from('users')
        .update({ locale_settings: currentLocale, updated_at: new Date().toISOString() })
        .eq('id', user.id)

      if (error) {
        return NextResponse.json({ error: 'Sozlamalarni saqlashda xatolik' }, { status: 500 })
      }

      return NextResponse.json({
        success: true,
        debtorNotifyEnabled: enabled,
        message: enabled
          ? 'Qarzdorlarga avtomatik Telegram xabarnoma yoqildi'
          : "Qarzdorlarga avtomatik Telegram xabarnoma o'chirildi",
      })
    }

    if (action === 'update_report_settings') {
      const updated = await telegramService.updateReportSettings(adminSupabase, user.id, {
        time: typeof reportTime === 'string' ? reportTime : undefined,
        enabled: typeof reportEnabled === 'boolean' ? reportEnabled : undefined,
      })

      if (!updated) {
        return NextResponse.json({ error: 'Sozlamalarni saqlashda xatolik' }, { status: 500 })
      }

      return NextResponse.json({
        success: true,
        message: "Kunlik hisobot sozlamalari muvaffaqiyatli saqlandi",
        reportTime,
        reportEnabled,
      })
    }

    if (action === 'unlink') {
      await telegramService.unlinkUser(adminSupabase, user.id)
      return NextResponse.json({ success: true, message: 'Telegram hisob muvaffaqiyatli uzildi' })
    }

    if (action === 'test_message') {
      const settings = (user.locale_settings as any) || {}
      const telegramChatId = settings.telegram_chat_id
      if (!telegramChatId) {
        return NextResponse.json({ error: 'Telegram hisob ulanmagan' }, { status: 400 })
      }

      const storeTitle = user.store_name || user.full_name || "Mening Do'konim"
      const result = await telegramService.sendMessage(
        telegramChatId,
        `🔔 <b>Test Bildirishnomasi!</b>\n\n` +
        `Hurmatli <b>${storeTitle}</b>, sizning Qarz Daftari profilingiz va Telegram bot o'rtasidagi aloqa a'lo darajada ishlamoqda. 🚀`,
        {
          parse_mode: 'HTML',
          reply_markup: telegramService.getMerchantKeyboard(),
        }
      )

      if (!result.ok) {
        return NextResponse.json(
          { error: result.description || 'Xabar yuborishda xatolik yuz berdi' },
          { status: 500 }
        )
      }

      return NextResponse.json({ success: true, message: 'Test xabari Telegramingizga yuborildi!' })
    }

    return NextResponse.json({ error: "Noto'g'ri amal (action)" }, { status: 400 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 })
  }
}
