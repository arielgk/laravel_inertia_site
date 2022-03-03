<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class PublicationsTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('publications')->delete();
        
        \DB::table('publications')->insert(array (
            0 => 
            array (
                'authors' => 'Curcio D; Cané A; Fernández FA; Correa J',
                'created_at' => '2022-02-16 14:53:12',
                'description' => NULL,
                'doi' => '10.1007/s40121-019-0231-8.',
                'id' => 6,
            'journal' => 'Infect Dis Ther. 2019 Mar;8(1):87-103.',
                'title' => 'Clostridium difficile-associated Diarrhea in Developing Countries: A Systematic Review and Meta-Analysis.',
                'title_en' => 'Clostridium difficile-associated Diarrhea in Developing Countries: A Systematic Review and Meta-Analysis.',
                'updated_at' => '2022-02-16 14:53:12',
                'url' => 'http://',
                'year' => '2019',
            ),
            1 => 
            array (
                'authors' => 'Curcio D; Cané A; Fernández FA; Correa J',
                'created_at' => '2022-02-16 14:53:12',
                'description' => NULL,
                'doi' => '10.1007/s40121-019-0231-8.',
                'id' => 7,
            'journal' => 'Infect Dis Ther. 2019 Mar;8(1):87-103.',
                'title' => 'Clostridium difficile-associated Diarrhea in Developing Countries: A Systematic Review and Meta-Analysis.',
                'title_en' => 'Clostridium difficile-associated Diarrhea in Developing Countries: A Systematic Review and Meta-Analysis.',
                'updated_at' => '2022-02-16 14:53:12',
                'url' => 'http://',
                'year' => '2019',
            ),
            2 => 
            array (
                'authors' => 'Curcio D; Cané A; Fernández FA; Correa J',
                'created_at' => '2022-02-16 14:53:12',
                'description' => NULL,
                'doi' => '10.1007/s40121-019-0231-8.',
                'id' => 8,
            'journal' => 'Infect Dis Ther. 2019 Mar;8(1):87-103.',
                'title' => 'Clostridium difficile-associated Diarrhea in Developing Countries: A Systematic Review and Meta-Analysis.',
                'title_en' => 'Clostridium difficile-associated Diarrhea in Developing Countries: A Systematic Review and Meta-Analysis.',
                'updated_at' => '2022-02-16 14:53:12',
                'url' => 'http://',
                'year' => '2019',
            ),
            3 => 
            array (
                'authors' => 'Curcio D; Cané A; Fernández FA; Correa J',
                'created_at' => '2022-02-16 14:53:12',
                'description' => NULL,
                'doi' => '10.1007/s40121-019-0231-8.',
                'id' => 9,
            'journal' => 'Infect Dis Ther. 2019 Mar;8(1):87-103.',
                'title' => 'Clostridium difficile-associated Diarrhea in Developing Countries: A Systematic Review and Meta-Analysis.',
                'title_en' => 'Clostridium difficile-associated Diarrhea in Developing Countries: A Systematic Review and Meta-Analysis.',
                'updated_at' => '2022-02-16 14:53:12',
                'url' => 'http://',
                'year' => '2019',
            ),
        ));
        
        
    }
}