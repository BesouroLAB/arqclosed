import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Simple helper to create an authenticated Supabase client from the incoming request
function createAuthClient(request: Request) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://gebzftenhvwzvgizdzde.supabase.co"
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy'

    const authHeader = request.headers.get('authorization')

    return createClient(supabaseUrl, supabaseServiceKey, {
        global: {
            headers: authHeader ? { Authorization: authHeader } : {},
        }
    })
}

export async function GET(request: Request) {
    try {
        const supabase = createAuthClient(request)

        // Attempt to get user to ensure authentication
        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        const status = searchParams.get('status')

        let query = supabase.from('proposals').select('*').eq('user_id', user.id).order('created_at', { ascending: false })

        if (status) query = query.eq('status', status)

        const { data, error } = await query

        if (error) {
            console.error('[API] Error fetching proposals:', error)
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json(data)
    } catch (err) {
        console.error('[API] Internal GET error:', err)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const supabase = createAuthClient(request)

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const body = await request.json()

        const { data, error } = await supabase
            .from('proposals')
            .insert({
                user_id: user.id,
                client_name: body.client_name || 'Novo Cliente',
                project_type: body.project_type || 'Residencial',
                location: body.location || '',
                area_sqm: body.area_sqm || 0,
                status: body.status || 'draft',
                content: body.content || {},
                images: body.images || [],
                total_value: body.total_value || 0
            })
            .select()
            .single()

        if (error) {
            console.error('[API] Error creating proposal:', error)
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json(data, { status: 201 })
    } catch (err) {
        console.error('[API] Internal POST error:', err)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function PATCH(request: Request) {
    try {
        const supabase = createAuthClient(request)

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({ error: 'Missing proposal ID' }, { status: 400 })
        }

        const body = await request.json()

        const { data, error } = await supabase
            .from('proposals')
            .update({ ...body, updated_at: new Date().toISOString() })
            .eq('id', id)
            .eq('user_id', user.id) // Security check
            .select()
            .single()

        if (error) {
            console.error('[API] Error updating proposal:', error)
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json(data)
    } catch (err) {
        console.error('[API] Internal PATCH error:', err)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function DELETE(request: Request) {
    try {
        const supabase = createAuthClient(request)

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({ error: 'Missing proposal ID' }, { status: 400 })
        }

        const { error } = await supabase
            .from('proposals')
            .delete()
            .eq('id', id)
            .eq('user_id', user.id) // Security check

        if (error) {
            console.error('[API] Error deleting proposal:', error)
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return new NextResponse(null, { status: 204 })
    } catch (err) {
        console.error('[API] Internal DELETE error:', err)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
