import { NextRequest, NextResponse } from 'next/server';
import type { components } from '../../../types/api';

type Drug = components['schemas']['Drug'];
type ApiError = components['schemas']['Error'];

const mockDrugData = (id: string): Drug => ({
  id,
  name: `Drug ${id.charAt(0).toUpperCase() + id.slice(1)}`,
  score: Math.random() * 10,
  description: 'A therapeutic medication used for treating various conditions.',
  dosage: '500mg',
  sideEffects: ['Nausea', 'Headache', 'Dizziness'],
  contraindications: ['Pregnancy', 'Liver disease'],
  manufacturer: 'Pharma Corp',
  approvedDate: '2023-05-15',
});

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simulate occasional errors (10% chance)
  if (Math.random() < 0.1) {
    const error: ApiError = { error: 'Failed to fetch drug data' };
    return NextResponse.json(error, { status: 500 });
  }
  
  const drug: Drug = mockDrugData(id);
  return NextResponse.json(drug);
}