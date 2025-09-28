import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { city: string } }
) {
  try {
    const city = decodeURIComponent(params.city)
    
    // Get properties for the city
    const properties = await prisma.property.findMany({
      where: {
        city: {
          contains: city,
          mode: 'insensitive'
        }
      }
    })

    if (properties.length === 0) {
      return NextResponse.json(
        { error: 'Không tìm thấy dữ liệu cho thành phố này' },
        { status: 404 }
      )
    }

    // Get current market data (interest rates)
    const marketData = await prisma.marketData.findMany({
      orderBy: {
        updatedAt: 'desc'
      }
    })

    return NextResponse.json({
      city,
      properties,
      marketData
    })
  } catch (error) {
    console.error('Market data error:', error)
    return NextResponse.json(
      { error: 'Lỗi server' },
      { status: 500 }
    )
  }
}

