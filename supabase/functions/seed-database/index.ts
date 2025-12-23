import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Create test users
    const testUsers = [
      { email: 'learner@example.com', password: 'password123', name: 'Ahmed Al Mansouri', avatar: '👨‍💼', roles: ['learner'] },
      { email: 'educator@example.com', password: 'password123', name: 'Fatima Al Zahra', avatar: '👩‍🏫', roles: ['educator'] },
      { email: 'employer@example.com', password: 'password123', name: 'Mohammed Al Qasimi', avatar: '👨‍💼', roles: ['employer'] },
      { email: 'demo@example.com', password: 'password123', name: 'Demo User', avatar: '🧪', roles: ['learner', 'educator', 'employer'] },
    ];

    const createdUsers: any[] = [];
    
    for (const user of testUsers) {
      const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email: user.email,
        password: user.password,
        email_confirm: true,
      });

      if (authError && !authError.message.includes('already')) {
        console.error('Auth error:', authError);
        continue;
      }

      const userId = authData?.user?.id;
      if (userId) {
        await supabase.from('profiles').upsert({
          id: userId,
          email: user.email,
          name: user.name,
          avatar: user.avatar,
          roles: user.roles,
        });
        createdUsers.push({ ...user, id: userId });
      }
    }

    // Create skills
    const skills = [
      { name: 'Python', category: 'technical' },
      { name: 'JavaScript', category: 'technical' },
      { name: 'React', category: 'technical' },
      { name: 'Node.js', category: 'technical' },
      { name: 'SQL', category: 'technical' },
      { name: 'Data Analysis', category: 'technical' },
      { name: 'Machine Learning', category: 'technical' },
      { name: 'Product Management', category: 'business' },
      { name: 'Marketing', category: 'business' },
      { name: 'UI/UX Design', category: 'design' },
      { name: 'Graphic Design', category: 'design' },
      { name: 'Communication', category: 'soft' },
      { name: 'Leadership', category: 'soft' },
      { name: 'DevOps', category: 'technical' },
      { name: 'AWS', category: 'technical' },
      { name: 'Agile', category: 'business' },
      { name: 'Figma', category: 'design' },
      { name: 'Illustration', category: 'design' },
      { name: 'Video Editing', category: 'design' },
      { name: 'Content Writing', category: 'business' },
    ];

    await supabase.from('skills').upsert(skills, { onConflict: 'name' });

    // Create companies
    const companies = [
      { name: 'TechCorp', logo: '🚀', industry: 'Technology', location: 'Dubai, UAE', size: '500+ employees', description: 'Leading tech innovation company' },
      { name: 'DataFlow', logo: '📊', industry: 'Data Science', location: 'Remote', size: '100-200 employees', description: 'Data science and analytics' },
      { name: 'DesignStudio', logo: '🎨', industry: 'Design', location: 'Dubai, UAE', size: '50-100 employees', description: 'Creative design agency' },
      { name: 'InnovateTech', logo: '💡', industry: 'Technology', location: 'Sharjah, UAE', size: '50-100 employees', description: 'Innovative startup' },
      { name: 'GlobalBiz', logo: '🌍', industry: 'Consulting', location: 'Dubai, UAE', size: '1000+ employees', description: 'Global consulting firm' },
      { name: 'CreativeHub', logo: '✨', industry: 'Marketing', location: 'Dubai, UAE', size: '100-200 employees', description: 'Digital marketing agency' },
      { name: 'CloudSys', logo: '☁️', industry: 'Technology', location: 'Remote', size: '200-500 employees', description: 'Cloud infrastructure provider' },
      { name: 'EducationPlus', logo: '📚', industry: 'EdTech', location: 'Dubai, UAE', size: '100-200 employees', description: 'Educational technology company' },
    ];

    const { data: companiesData } = await supabase.from('companies').upsert(companies, { onConflict: 'name' }).select();

    return new Response(JSON.stringify({ success: true, message: 'Database seeded successfully', users: createdUsers.length, companies: companiesData?.length }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});