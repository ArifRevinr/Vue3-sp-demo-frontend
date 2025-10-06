<template>
<section class="dashboard">
<main-layout>
    <div id="two-fa-wrapper" class="border rounded mb-2 bg-white p-1">
        <div class="row">
            <div class="col-10 col-md-6">
                <h5 class="mb-0 text-primary">
                    Two-Factor Authentication (2FA)
                    <span class="badge badge-pill badge-light-success has-tooltip" v-if="info.two_fa.two_fa_status">
                        Active
                    </span>
                    <span v-else class="badge badge-pill badge-light-danger has-tooltip">
                        Inactive
                    </span>
                </h5>
            </div>
            <div class="col text-right">                    
                <div class="custom-control-success custom-control custom-switch">
                    <input id="2fy" type="checkbox" name="check-button" class="custom-control-input" v-on:change="two_fa_both_uni_agent()" v-model="info.two_fa.two_fa_status">
                    <label for="2fy" class="custom-control-label"></label>
                </div>
            </div>
        </div>
        <div class="row mt-1" v-if="info.two_fa.two_fa_status">
            <div class="col-10 col-md-6">
                <h5 class="mb-0 ml-5 text-primary">
                    2FA for university user login
                    <span class="badge badge-pill badge-light-success has-tooltip" v-if="info.two_fa.two_fa_uni_status">Active</span>
                    <span class="badge badge-pill badge-light-danger has-tooltip" v-else>Inactive</span>
                </h5>
            </div>
            <div class="col text-right">
                <div class="custom-control-success custom-control custom-switch">
                    <input id="2fy-uni" type="checkbox" name="check-button" class="custom-control-input" v-model="info.two_fa.two_fa_uni_status"  v-on:change="update_two_fa_statuses()"/>
                    <label for="2fy-uni" class="custom-control-label"></label>
                </div>
            </div>
        </div>
        <div class="row mt-1" v-if="info.two_fa.two_fa_status">
            <div class="col-10 col-md-6">
                <h5 class="mb-0 ml-5 text-primary">
                    2FA for agent login
                    <span class="badge badge-pill badge-light-success has-tooltip" v-if="info.two_fa.two_fa_agent_status">Active</span>
                    <span class="badge badge-pill badge-light-danger has-tooltip" v-else>Inactive</span>
                </h5>
            </div>
            <div class="col text-right">
                <div class="custom-control-success custom-control custom-switch">
                    <input id="2fy-agent" type="checkbox" name="check-button" class="custom-control-input" v-model="info.two_fa.two_fa_agent_status" v-on:change="update_two_fa_statuses()"/>
                    <label for="2fy-agent" class="custom-control-label"></label>
                </div>
            </div>
        </div>
    </div>
</main-layout>
</section>
</template>

<script>

import MainLayout from '../MainLayout.vue';
import feather from 'feather-icons';
import Treeselect from '@riophae/vue-treeselect';

export default{
    name: 'AddRegion',
    components:{
        MainLayout, Treeselect
    },
    data:()=>{
        return {
            info:{
                two_fa:{
                    two_fa_status:false,
                    two_fa_uni_status: false,
                    two_fa_agent_status: false
                }
            }
        };
    },
    computed: {
        store_countries: function(){

            return this.$store.state.site.countries

        },
        treeselect_countries: function(){
            return this.store_countries.map(each=>{
                return {
                    id: each.id,
                    label: each.name
                }
            });
        }
    },
    created () {
        this.setup_urls();
    },
    methods:{
        two_fa_both_uni_agent: function(){

            let ref=this;
            
            if(ref.info.two_fa.two_fa_status){
                ref.info.two_fa.two_fa_uni_status=true;
                ref.info.two_fa.two_fa_agent_status=true;
            }else{
                ref.info.two_fa.two_fa_uni_status=false;
                ref.info.two_fa.two_fa_agent_status=false;
            }

            ref.update_two_fa_statuses();

        },
        update_two_fa_statuses: async function () {

            var ref=this;
            var jq=ref.jq();

            try{
                ref.wait_me('#two-fa-wrapper');
                var res = await jq.post(ref.url('api/v1/uclan/ajax/update_two_fa_statuses'), ref.info.two_fa);
                ref.alert(res.msg);
            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }finally{
                ref.wait_me('#two-fa-wrapper', 'hide');
            }

        },
        basic_settings_init_data: async function(){

            let ref=this;
            var jq=ref.jq();

            try{
                var res = await jq.get(ref.url('api/v1/uclan/ajax/basic_settings_init_data'));
                ref.info.two_fa=res.data.two_fa;
            }catch(err){
                ref.alert(ref.err_msg(err), 'error');
            }

        }
    },
    mounted: function(){
        feather.replace();
        this.basic_settings_init_data();
    }
}
</script>
