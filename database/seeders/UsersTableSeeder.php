<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class UsersTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('users')->delete();
        
        \DB::table('users')->insert(array (
            0 => 
            array (
                'created_at' => '2022-02-16 12:11:54',
                'email' => 'admin@admin.com',
                'email_verified_at' => NULL,
                'id' => 1,
                'name' => 'admin',
                'password' => '$2y$10$BWAaX5oUIn09BiwnWw2oHeMa1b9xzRRimgOSxUHobehDUi/RqySDS',
                'remember_token' => NULL,
                'updated_at' => '2022-02-16 12:11:54',
            ),
        ));
        
        
    }
}